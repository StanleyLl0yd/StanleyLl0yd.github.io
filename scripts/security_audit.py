from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
REQUIRED_CSP = {
    "default-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "object-src 'none'",
    "script-src 'self'",
    "script-src-attr 'none'",
    "style-src 'self'",
    "style-src-elem 'self'",
    "style-src-attr 'none'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'none'",
    "child-src 'none'",
    "frame-src 'none'",
    "media-src 'none'",
    "manifest-src 'none'",
    "worker-src 'none'",
    "upgrade-insecure-requests",
    "trusted-types 'none'",
    "require-trusted-types-for 'script'",
}

SUNO_SAVER_PATHS = {"tools/suno/index.html", "en/tools/suno/index.html", "ru/tools/suno/index.html"}
SUNO_SAVER_CSP = (
    REQUIRED_CSP
    - {"img-src 'self'", "connect-src 'none'"}
    | {
        "img-src 'self' https://suno.ai https://*.suno.ai https://suno.com https://*.suno.com",
        "connect-src 'self' https://stanleyll0yd-suno-saver-api-2026092.vercel.app",
    }
)
TEXT_SUFFIXES = {".html", ".css", ".js", ".mjs", ".json", ".md", ".txt", ".xml", ".svg", ".yml", ".yaml", ".py"}
SECRET_PATTERNS = {
    "private key": re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    "GitHub token": re.compile(r"\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b"),
    "AWS access key": re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
}
DANGEROUS_JS = {
    "eval": re.compile(r"\beval\s*\("),
    "Function constructor": re.compile(r"\bnew\s+Function\s*\("),
    "innerHTML": re.compile(r"\.innerHTML\b"),
    "outerHTML": re.compile(r"\.outerHTML\b"),
    "insertAdjacentHTML": re.compile(r"\.insertAdjacentHTML\s*\("),
    "document.write": re.compile(r"\bdocument\.write\s*\("),
}
WRITE_PERMISSION = re.compile(
    r"^\s*(actions|attestations|checks|contents|deployments|discussions|id-token|issues|models|packages|pages|pull-requests|repository-projects|security-events|statuses):\s*write\s*$",
    re.MULTILINE,
)
ALLOWED_WORKFLOW_WRITES = {
    ".github/workflows/codeql.yml": {"security-events"},
    ".github/workflows/pages.yml": {"pages", "id-token"},
}


def is_external(value: str) -> bool:
    parsed = urlparse(value)
    return parsed.scheme in {"http", "https"} and bool(parsed.netloc)


class SiteParser(HTMLParser):
    def __init__(self, path: Path, *, allow_form: bool = False) -> None:
        super().__init__(convert_charrefs=True)
        self.path = path
        self.allow_form = allow_form
        self.errors: list[str] = []
        self.csp = ""
        self.referrer = ""
        self._script_has_src = False
        self._inside_script = False
        self._script_data = ""

    def handle_starttag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        attrs = {k.lower(): (v or "") for k, v in attrs_list}
        tag = tag.lower()

        for name, value in attrs.items():
            if name == "style":
                self.errors.append("inline style attribute")
            if name.startswith("on"):
                self.errors.append("inline event handler")
            if value.strip().lower().startswith("javascript:"):
                self.errors.append("javascript: URL")

        if tag in {"form", "iframe", "object", "embed"}:
            if tag != "form" or not self.allow_form:
                self.errors.append("forbidden active/embed element")

        if tag == "meta":
            if attrs.get("http-equiv", "").lower() == "content-security-policy":
                self.csp = attrs.get("content", "")
            if attrs.get("name", "").lower() == "referrer":
                self.referrer = attrs.get("content", "")

        if tag == "script":
            self._inside_script = True
            self._script_data = ""
            src = attrs.get("src", "")
            self._script_has_src = bool(src)
            if src and is_external(src):
                self.errors.append("external script source")

        if tag in {"img", "source", "video", "audio"}:
            src = attrs.get("src", "")
            if src and is_external(src):
                self.errors.append("external media source")

        if tag == "link":
            rel = set(attrs.get("rel", "").lower().split())
            href = attrs.get("href", "")
            if rel & {"stylesheet", "icon", "manifest", "preload", "modulepreload"} and is_external(href):
                self.errors.append("external subresource link")

        if tag == "a" and attrs.get("target", "").lower() == "_blank":
            rel = set(attrs.get("rel", "").lower().split())
            if {"noopener", "noreferrer"} - rel:
                self.errors.append("target=_blank missing required rel protections")

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "script":
            if self._inside_script and not self._script_has_src and self._script_data.strip():
                self.errors.append("inline script block")
            self._inside_script = False
            self._script_has_src = False
            self._script_data = ""

    def handle_data(self, data: str) -> None:
        if self._inside_script:
            self._script_data += data


def audit_html(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    relative = path.relative_to(ROOT).as_posix()
    if relative == "google2eff786d7f3e74f1.html":
        # Google's ownership proof is a fixed inert text file, not an HTML document.
        expected = b"google-site-verification: google2eff786d7f3e74f1.html"
        return [] if path.read_bytes() == expected else ["invalid Google site verification file"]
    is_suno_saver = relative in SUNO_SAVER_PATHS
    parser = SiteParser(path, allow_form=is_suno_saver)
    parser.feed(text)
    errors = list(parser.errors)

    policy = {item.strip() for item in parser.csp.split(";") if item.strip()}
    required_csp = SUNO_SAVER_CSP if is_suno_saver else REQUIRED_CSP
    if required_csp - policy:
        errors.append("CSP is missing required directives")
    if parser.referrer.lower() != "no-referrer":
        errors.append("referrer policy must be no-referrer")
    if "http://" in text.lower():
        errors.append("insecure http:// URL")
    return errors


def audit_javascript(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    errors: list[str] = []
    for pattern in DANGEROUS_JS.values():
        if pattern.search(text):
            errors.append("dangerous JavaScript sink")
    return errors


def audit_svg(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8").lower()
    errors: list[str] = []
    for marker in ("<script", "javascript:", "onload=", "onerror=", "<foreignobject"):
        if marker in text:
            errors.append("active SVG content")

    # The canonical SVG XML namespace is an identifier, not a network request.
    scrubbed = text.replace("http://www.w3.org/2000/svg", "")
    if "http://" in scrubbed:
        errors.append("insecure external SVG reference")
    return errors


def audit_workflows() -> list[tuple[Path, str]]:
    errors: list[tuple[Path, str]] = []
    workflow_dir = ROOT / ".github" / "workflows"
    if not workflow_dir.exists():
        return errors
    sha_ref = re.compile(r"^[0-9a-f]{40}(?:\s*#.*)?$")
    codeql_refs: set[str] = set()
    for path in sorted(workflow_dir.glob("*.y*ml")):
        text = path.read_text(encoding="utf-8")
        relative = path.relative_to(ROOT).as_posix()
        allowed_writes = ALLOWED_WORKFLOW_WRITES.get(relative, set())

        if "pull_request_target:" in text:
            errors.append((path, "pull_request_target is forbidden"))
        if "write-all" in text:
            errors.append((path, "write-all permissions are forbidden"))
        for match in WRITE_PERMISSION.finditer(text):
            if match.group(1) not in allowed_writes:
                errors.append((path, "unauthorized write-capable workflow permission"))

        for line in text.splitlines():
            stripped = line.strip()
            if stripped.startswith("uses:") or stripped.startswith("- uses:"):
                value = stripped.split("uses:", 1)[1].strip()
                if "@" not in value:
                    errors.append((path, "unpinned action reference"))
                    continue
                ref = value.rsplit("@", 1)[1]
                if not sha_ref.match(ref):
                    errors.append((path, "action must be pinned to a full commit SHA"))
                if value.startswith("github/codeql-action/"):
                    codeql_refs.add(ref.split("#", 1)[0].strip())
    if len(codeql_refs) > 1:
        errors.append((workflow_dir / "codeql.yml", "CodeQL action steps must share one pinned SHA"))
    return errors


def audit_secrets() -> list[tuple[Path, str]]:
    errors: list[tuple[Path, str]] = []
    for path in ROOT.rglob("*"):
        if not path.is_file() or ".git" in path.parts or path.suffix.lower() not in TEXT_SUFFIXES:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        for pattern in SECRET_PATTERNS.values():
            if pattern.search(text):
                errors.append((path, "possible secret detected"))
    return errors


def main() -> int:
    findings: list[tuple[Path, str]] = []

    if not (ROOT / ".nojekyll").exists():
        findings.append((ROOT / ".nojekyll", "missing .nojekyll for pure static deployment"))

    for path in sorted(ROOT.rglob("*.html")):
        if ".git" not in path.parts:
            findings.extend((path, error) for error in audit_html(path))
    for pattern in ("*.js", "*.mjs"):
        for path in sorted(ROOT.rglob(pattern)):
            if ".git" not in path.parts:
                findings.extend((path, error) for error in audit_javascript(path))
    for path in sorted(ROOT.rglob("*.svg")):
        if ".git" not in path.parts:
            findings.extend((path, error) for error in audit_svg(path))

    findings.extend(audit_workflows())
    findings.extend(audit_secrets())

    for path in ROOT.rglob("*"):
        if path.is_symlink():
            findings.append((path, "symbolic links are forbidden in the published site"))

    if findings:
        print("Security audit failed: repository policy violation detected.", file=sys.stderr)
        return 1

    print("Security audit passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
