(() => {
  "use strict";

  const root = document.documentElement;

  if (window.top !== window.self) {
    root.classList.add("frame-blocked");
    try {
      window.top.location.replace(window.self.location.href);
    } catch {}
    return;
  }

  const translations = {
    en: {
      skip: "Skip to content",
      navApps: "Apps",
      navAbout: "About",
      eyebrow: "Independent software developer",
      heroTitle: "Useful software that respects your time and privacy.",
      heroLead: "I build apps with clear interfaces, local processing wherever practical and minimal data collection.",
      viewApps: "Explore apps",
      githubProfile: "GitHub profile",
      appsEyebrow: "Software",
      appsTitle: "Apps",
      appsLead: "Tools for everyday use.",
      pgSummary: "An offline password generator with flexible rules and a strength indicator.",
      tagOffline: "100% offline",
      tagNoAds: "No ads",
      tagNoTracking: "No tracking",
      learnMore: "Learn more →",
      moreApps: "More apps",
      moreAppsText: "New projects will appear here as their pages become available.",
      aboutEyebrow: "About",
      aboutTitle: "Stanley Lloyd",
      aboutText1: "I'm an independent developer working on Android apps, desktop software and utilities.",
      aboutText2: "This is the official home for my apps, with product details, downloads, privacy policies and support links. Closed-source projects remain closed-source.",
      privacy: "Privacy",
      home: "Home",
      backHome: "← All apps",
      pgHero: "Generate strong passwords on your Android device.",
      getRustore: "Get it on RuStore ↗",
      downloadApk: "Download APK ↗",
      demoLabel: "Password preview",
      demoNote: "This is an example, not a password generator. Generate actual passwords in the app.",
      whyTitleSmall: "Privacy by design",
      whyTitle: "Built to stay offline",
      featureOfflineTitle: "No Internet permission",
      featureOfflineText: "The app works fully offline and does not communicate with remote servers.",
      featureRandomTitle: "Secure generation",
      featureRandomText: "Passwords are generated locally using Android SecureRandom.",
      featureTrackingTitle: "No analytics or ads",
      featureTrackingText: "No analytics, tracking, advertising SDKs or cloud accounts.",
      featureRulesTitle: "Flexible rules",
      featureRulesText: "Choose the length and character groups, whether to exclude ambiguous symbols, and how to handle duplicates.",
      featureStrengthTitle: "Strength indicator",
      featureStrengthText: "The indicator looks at length, character variety, repetition, sequences and common weak patterns.",
      featureUiTitle: "Native Android interface",
      featureUiText: "Material 3, light and dark themes, Dynamic Color on Android 12+, English and Russian.",
      detailsEyebrow: "Details",
      detailsTitle: "What it stores",
      passwordsLabel: "Passwords",
      passwordsValue: "Only in memory, never saved by the app",
      settingsLabel: "Settings",
      settingsValue: "Generator preferences stored locally",
      networkLabel: "Network",
      networkValue: "No INTERNET permission",
      analyticsLabel: "Analytics",
      analyticsValue: "None",
      ctaTitle: "Create passwords without sending them anywhere.",
      ctaText: "Available for Android 8.0+, Windows 10+ and macOS 13+.",
      privacyPolicy: "Privacy policy",
      backProduct: "← Password Generator",
      privacyTitle: "Privacy Policy",
      privacyUpdated: "Last updated: September 18, 2026",
      privacyIntro: "Password Generator creates passwords offline in native apps for Android, Windows and macOS.",
      privacyCollectionTitle: "Data collection",
      privacyCollectionText: "Password Generator does not collect, transmit, sell, share or otherwise disclose personal data or usage data. It does not use analytics, advertising SDKs, tracking, telemetry, crash-reporting services, cloud synchronization, remote accounts or a backend service.",
      privacyNetworkTitle: "Network access",
      privacyNetworkText: "The app's features do not require network access. Android does not request the INTERNET permission; the Windows and macOS apps contain no product networking. The operating system opens About links externally.",
      privacyPasswordsTitle: "Passwords",
      privacyPasswordsText: "Passwords are generated on the device using the operating system's cryptographic random source: SecureRandom on Android, BCryptGenRandom on Windows and SecRandomCopyBytes on macOS. Generated passwords exist only in process memory; Password Generator never saves them to persistent storage.",
      privacyClipboardText: "When you copy a password, it goes into the system clipboard. Where supported, Password Generator marks it as sensitive and schedules cleanup after 60 seconds. Only the app's own still-current value is cleared; newer clipboard content is left untouched.",
      privacySettingsTitle: "Local settings",
      privacySettingsText: "The app stores only non-secret generator preferences on the device, using Android DataStore, the current user's Windows Registry hive or macOS UserDefaults. Generated passwords are never included. Android app backup is disabled, and the transfer rules exclude generator preferences.",
      privacyPermissionsTitle: "Platform permissions",
      privacyPermissionsText: "On Android, the app requests only vibration permission for haptic feedback and does not request INTERNET. On Windows, it runs as the current user without elevation. The macOS app uses App Sandbox and has no network entitlement for product functionality.",
      privacyChildrenTitle: "Children",
      privacyChildrenText: "The app does not collect personal or usage data from anyone, including children.",
      privacyThirdTitle: "Third-party services",
      privacyThirdText: "The app does not integrate third-party analytics, advertising, tracking, authentication, cloud or telemetry services. The operating system opens external About links in another app, such as a browser. Those services have their own privacy practices.",
      privacyChangesTitle: "Changes",
      privacyChangesText: "If the app changes how it handles data, this policy will be updated before or at the time of the corresponding release.",
      privacyContactTitle: "Contact",
      privacyContactText: "Use the project's GitHub repository for privacy questions, bug reports or other enquiries."
    },
    ru: {
      skip: "Перейти к содержимому",
      navApps: "Приложения",
      navAbout: "О разработчике",
      eyebrow: "Независимый разработчик",
      heroTitle: "Полезные приложения с заботой о вашем времени и данных.",
      heroLead: "Я создаю приложения с понятным интерфейсом, локальной обработкой данных там, где это возможно, и минимальным сбором информации.",
      viewApps: "Выбрать приложение",
      githubProfile: "Профиль на GitHub",
      appsEyebrow: "Программы",
      appsTitle: "Приложения",
      appsLead: "Программы для повседневных задач.",
      pgSummary: "Генератор паролей без интернета с гибкими настройками и оценкой стойкости.",
      tagOffline: "Без интернета",
      tagNoAds: "Без рекламы",
      tagNoTracking: "Без отслеживания",
      learnMore: "Подробнее →",
      moreApps: "Другие приложения",
      moreAppsText: "Новые проекты будут появляться здесь по мере подготовки их страниц.",
      aboutEyebrow: "О разработчике",
      aboutTitle: "Stanley Lloyd",
      aboutText1: "Я независимый разработчик приложений для Android, настольных программ и утилит.",
      aboutText2: "Это официальный сайт моих приложений. Здесь собраны описания, загрузки, политики конфиденциальности и ссылки для обратной связи. Исходный код закрытых проектов не публикуется.",
      privacy: "Конфиденциальность",
      home: "Главная",
      backHome: "← Все приложения",
      pgHero: "Создавайте надёжные пароли прямо на устройстве Android.",
      getRustore: "Скачать в RuStore ↗",
      downloadApk: "Скачать APK ↗",
      demoLabel: "Пример пароля",
      demoNote: "Это пример, а не генератор. Настоящие пароли создаются только в приложении.",
      whyTitleSmall: "Конфиденциальность",
      whyTitle: "Работает без интернета",
      featureOfflineTitle: "Без доступа к интернету",
      featureOfflineText: "Приложение полностью работает без интернета и не обращается к удалённым серверам.",
      featureRandomTitle: "Надёжная генерация",
      featureRandomText: "Пароли создаются локально с помощью Android SecureRandom.",
      featureTrackingTitle: "Без аналитики и рекламы",
      featureTrackingText: "В приложении нет аналитики, отслеживания, рекламных библиотек и облачных учётных записей.",
      featureRulesTitle: "Гибкие настройки",
      featureRulesText: "Выбирайте длину, группы символов, исключение похожих знаков и правила обработки повторов.",
      featureStrengthTitle: "Оценка стойкости",
      featureStrengthText: "Оценка учитывает длину, разнообразие символов, повторы, последовательности и распространённые слабые шаблоны.",
      featureUiTitle: "Нативный интерфейс Android",
      featureUiText: "Material 3, светлая и тёмная темы, Dynamic Color на Android 12+, русский и английский.",
      detailsEyebrow: "Данные",
      detailsTitle: "Что хранит приложение",
      passwordsLabel: "Пароли",
      passwordsValue: "Только в памяти, без сохранения",
      settingsLabel: "Настройки",
      settingsValue: "Настройки генератора остаются на устройстве",
      networkLabel: "Сеть",
      networkValue: "Нет разрешения INTERNET",
      analyticsLabel: "Аналитика",
      analyticsValue: "Отсутствует",
      ctaTitle: "Создавайте пароли без передачи данных в интернет.",
      ctaText: "Для Android 8.0+, Windows 10+ и macOS 13+.",
      privacyPolicy: "Политика конфиденциальности",
      backProduct: "← Password Generator",
      privacyTitle: "Политика конфиденциальности",
      privacyUpdated: "Последнее обновление: 18 сентября 2026 года",
      privacyIntro: "Password Generator — генератор паролей, который работает без интернета. Доступны нативные приложения для Android, Windows и macOS.",
      privacyCollectionTitle: "Сбор данных",
      privacyCollectionText: "Password Generator не собирает, не передаёт, не продаёт, не предоставляет и иным образом не раскрывает персональные данные или сведения об использовании приложения. В нём нет аналитики, рекламных библиотек, отслеживания, телеметрии, сервисов отчётов о сбоях, облачной синхронизации, удалённых учётных записей и собственного сервера.",
      privacyNetworkTitle: "Доступ к сети",
      privacyNetworkText: "Для работы функций Password Generator подключение к сети не требуется. Android-версия не запрашивает разрешение INTERNET, а у приложений для Windows и macOS нет сетевых функций. Ссылки из раздела «О приложении» операционная система открывает во внешнем приложении.",
      privacyPasswordsTitle: "Пароли",
      privacyPasswordsText: "Пароли создаются на устройстве с помощью системных криптографических генераторов случайных чисел: SecureRandom на Android, BCryptGenRandom в Windows и SecRandomCopyBytes в macOS. Созданные пароли находятся только в памяти процесса. Password Generator не записывает их в постоянное хранилище.",
      privacyClipboardText: "При копировании пароль попадает в системный буфер обмена. Если платформа поддерживает соответствующую возможность, Password Generator помечает пароль как чувствительные данные и планирует очистку через 60 секунд. Удаляется только ранее скопированное самим приложением значение, если оно всё ещё находится в буфере; новое содержимое не затрагивается.",
      privacySettingsTitle: "Локальные настройки",
      privacySettingsText: "На устройстве сохраняются только несекретные параметры генератора — в Android DataStore, пользовательском разделе реестра Windows или macOS UserDefaults. Созданные пароли в настройки не входят. Резервное копирование данных Android-приложения отключено, а правила переноса исключают настройки генератора.",
      privacyPermissionsTitle: "Разрешения на разных платформах",
      privacyPermissionsText: "На Android приложение запрашивает только разрешение на вибрацию для тактильной обратной связи, без разрешения INTERNET. В Windows оно работает с правами текущего пользователя, не запрашивая повышения привилегий. Версия для macOS использует App Sandbox и не имеет разрешений на сетевой доступ для своих функций.",
      privacyChildrenTitle: "Дети",
      privacyChildrenText: "Приложение не собирает персональные данные или сведения об использовании ни у кого, в том числе у детей.",
      privacyThirdTitle: "Сторонние сервисы",
      privacyThirdText: "В приложение не встроены сторонние сервисы аналитики, рекламы, отслеживания, аутентификации, облачного хранения и телеметрии. Внешние ссылки из раздела «О приложении» операционная система открывает в другой программе, например в браузере. На соответствующих ресурсах действуют их собственные правила конфиденциальности.",
      privacyChangesTitle: "Изменения",
      privacyChangesText: "Если изменится порядок работы приложения с данными, политика конфиденциальности будет обновлена до выхода или одновременно с выходом соответствующей версии.",
      privacyContactTitle: "Контакты",
      privacyContactText: "Вопросы о конфиденциальности, сообщения об ошибках и другие обращения можно направить через репозиторий проекта на GitHub."
    }
  };

  const storedLang = localStorage.getItem("site-language");
  const fixedLang = root.dataset.fixedLang;
  let lang = fixedLang || (storedLang === "en" || storedLang === "ru" ? storedLang : null) || (navigator.language && navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en");

  const themeNames = {
    en: { auto: "automatic", light: "light", dark: "dark" },
    ru: { auto: "автоматически", light: "светлая", dark: "тёмная" }
  };

  const themeToggle = document.getElementById("theme-toggle");

  const updateThemeLabel = () => {
    if (!themeToggle) return;
    const theme = root.dataset.theme || "auto";
    themeToggle.title = lang === "ru" ? `Тема: ${themeNames.ru[theme]}` : `Theme: ${themeNames.en[theme]}`;
    themeToggle.setAttribute("aria-label", lang === "ru" ? "Переключить тему" : "Toggle color theme");
  };

  const setLocalizedAria = (selector, en, ru) => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute("aria-label", lang === "ru" ? ru : en);
  };

  const applyLanguage = () => {
    root.lang = lang;
    for (const anchor of document.querySelectorAll('a[data-localized-link]')) {
      const match = /^\/(?:en|ru)(\/(?:[a-z0-9-]+\/)*)([?#][^\r\n]*)?$/.exec(anchor.getAttribute('href') || '');
      if (match) anchor.setAttribute('href', '/' + (lang === 'ru' ? 'ru' : 'en') + match[1] + (match[2] || ''));
    }
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[lang][key]) element.textContent = translations[lang][key];
    });

    const toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = lang === "ru" ? "EN" : "RU";
      toggle.setAttribute("aria-label", lang === "ru" ? "Переключить на английский" : "Switch to Russian");
    }

    setLocalizedAria(".brand", "Stanley Lloyd home", "На главную страницу Stanley Lloyd");
    setLocalizedAria(".nav", "Primary navigation", "Основная навигация");
    setLocalizedAria(".product-system", "Stanley Lloyd product ecosystem", "Приложения и игры Stanley Lloyd");
    setLocalizedAria(".quick-facts", "Portfolio summary", "Кратко о портфолио");
    setLocalizedAria(".password-demo", "Password Generator interface preview", "Пример интерфейса Password Generator");

    updateThemeLabel();
    localStorage.setItem("site-language", lang);
  };

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    lang = lang === "ru" ? "en" : "ru";
    applyLanguage();
  });

  const storedTheme = localStorage.getItem("site-theme") || "auto";
  root.dataset.theme = storedTheme;
  const themes = ["auto", "light", "dark"];

  themeToggle?.addEventListener("click", () => {
    const current = root.dataset.theme || "auto";
    const next = themes[(themes.indexOf(current) + 1) % themes.length];
    root.dataset.theme = next;
    localStorage.setItem("site-theme", next);
    updateThemeLabel();
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  applyLanguage();
})();