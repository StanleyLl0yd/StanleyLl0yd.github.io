(() => {
  'use strict';

  const translations = {
    en: {
      skip: "Skip to content",
      pageTitle: "Suno Downloader — Save songs as MP3 or WAV",
      pageDescription: "Download public Suno songs as original audio, MP3 or WAV. No Suno login required. MP3 and WAV conversion takes place in your browser.",
      back: "← All products",
      toolEyebrow: "SUNO SAVER",
      heroTitle: "Suno Downloader",
      lead: "Paste a public Suno link to save the track in its original format, MP3 or WAV. There's no need to sign in to Suno; conversion takes place in your browser.",
      linkHeading: "Paste a Suno link",
      urlLabel: "Suno URL",
      urlPlaceholder: "https://suno.com/s/... or https://suno.com/song/...",
      open: "Open",
      checkingButton: "Checking…",
      hintIntro: "Supported public links:",
      hintPrivacy: "Only public tracks are requested.",
      publicTrack: "PUBLIC TRACK",
      defaultTrack: "Track",
      formatAria: "Audio format",
      originalDescription: "Fastest option, with no re-encoding",
      mp3Description: "192 kbps, converted in your browser",
      wavDescription: "16-bit PCM, converted in your browser",
      download: "Download",
      preparing: "Preparing…",
      guideEyebrow: "QUICK GUIDE",
      guideTitle: "How to download a Suno song",
      guideIntro: "Start with a public Suno link. Suno Saver checks the track before you choose a format and save the available audio.",
      stepPasteTitle: "Paste the public link",
      stepPasteText: "Copy a public Suno share, song or hook URL and paste it above.",
      stepChooseTitle: "Check the track and choose a format",
      stepChooseText: "Make sure the title is correct, then select Original, MP3 or WAV.",
      stepSaveTitle: "Download the audio",
      stepSaveText: "Save the available audio to your device. Any MP3 or WAV conversion happens in your browser.",
      noteWhatTitle: "How your data is handled",
      noteWhatText: "Only the public Suno link is sent to the serverless backend. The tool never requests passwords, cookies or account tokens, and the backend does not store audio files.",
      noteLimitsTitle: "Supported links and formats",
      noteLimitsText: "Suno Saver accepts public share, song and hook links. Save the available source audio as it is or convert playable audio to MP3 or WAV in your browser.",
      noteRightsTitle: "Rights and availability",
      noteRightsText: "Download your own compositions or material you have permission to use. Private, deleted or unavailable tracks cannot be retrieved. This tool does not change licensing or commercial-use rights.",
      faqTitle: "Frequently asked questions",
      faqMp3Question: "Can I download a Suno song as MP3?",
      faqMp3Answer: "Yes. Select MP3 for a supported public Suno track. If conversion is needed, it happens in your browser.",
      faqLoginQuestion: "Do I need to sign in to Suno?",
      faqLoginAnswer: "No. Suno Saver works with public links and never asks for your Suno password, cookies, session token or API token.",
      faqLinksQuestion: "Which Suno links are supported?",
      faqLinksAnswer: "Public suno.com share, /song/ and /hook/ links are supported. Private, deleted or otherwise unavailable tracks may not be downloadable.",
      statusCheckingLink: "Checking the link…",
      statusLoadingTrack: "Loading track data…",
      statusReady: "Ready. Choose a format and download the file.",
      statusLoadingAudio: "Loading audio…",
      statusFileHanded: "Done. Your browser has received the file.",
      progressLoadingOriginal: "Loading original audio…",
      progressSavingOriginal: "Saving original audio…",
      progressSavingMp3Original: "Saving MP3 without re-encoding…",
      progressDecoding: "Decoding audio…",
      progressCreatingWav: "Creating WAV…",
      progressCreatingMp3: "Creating MP3…",
      progressDone: "Done",
      sourceNote: "Source: {type} · Suno Mango · the backend decrypts the stream in transit without storing the file.",
      coverAlt: "Cover: {title}",
      errorBackendNotConfigured: "Suno Saver's server is not configured yet.",
      errorEnterLink: "Paste a Suno link.",
      errorLinkTooLong: "The link is too long.",
      errorInvalidLink: "Invalid link.",
      errorNeedSunoHttps: "Use a regular HTTPS link from suno.com.",
      errorSupportedRoutes: "Supported links are /s/<code>, /song/<uuid> and /hook/<id>.",
      errorBackendUnreachable: "Could not connect to the Suno Saver server.",
      errorBackendHttp: "The server returned HTTP {status}.",
      errorBackendInvalidResponse: "The server returned an invalid response.",
      errorBackendInvalidTrack: "The server returned invalid track information.",
      errorTrackNotFound: "No track could be identified. Check that the link opens without signing in to Suno, or paste a /song/<uuid> link.",
      errorUnsupportedUrl: "Invalid or unsupported Suno link.",
      errorUntrustedOrigin: "The server accepts requests only from the published Suno Saver page.",
      errorAudioUnavailable: "No available audio stream was found for this track.",
      errorMediaTooLarge: "The audio file exceeds the allowed size.",
      errorRightsChanged: "Suno changed the stream rights or encryption format. Suno Saver needs an update.",
      errorMediaUntrusted: "Suno returned an unsupported audio-stream address.",
      errorSunoTimeout: "Suno is taking too long to respond. Try again.",
      errorSunoNetwork: "Could not reach Suno. Try again.",
      errorShareHttp: "Suno did not allow the short link to be opened.",
      errorClipInvalid: "Suno did not return valid public track data.",
      errorRightsHttp: "Suno did not grant playback rights for this track.",
      errorMediaHttp: "Suno did not return the audio stream.",
      errorInternal: "Internal Suno Saver error. Try again later.",
      errorBackendGeneric: "Server error{status}.",
      errorUnsupportedAudio: "The server returned an unsupported audio stream.",
      errorAudioFetch: "Could not retrieve audio from the Suno Saver server.",
      errorAudioTooLargeBrowser: "The audio file is too large to process in this browser.",
      errorAudioLength: "The server returned an invalid audio-stream length.",
      errorDecodeUnsupported: "This browser does not support audio decoding.",
      errorDecodeFailed: "The browser could not decode the source audio stream.",
      errorWavTooLong: "The track is too long for 16-bit PCM WAV.",
      errorMp3Codec: "The MP3 codec did not load. Refresh the page and try again.",
      errorUnknown: "Unknown error."
    },
    ru: {
      skip: "Перейти к содержимому",
      pageTitle: "Suno Downloader — скачать музыку из Suno в MP3 или WAV",
      pageDescription: "Скачивайте общедоступные треки Suno по ссылке: в исходном формате, MP3 или WAV. Вход в Suno не нужен. Преобразование формата происходит в браузере.",
      back: "← Все проекты",
      toolEyebrow: "SUNO SAVER",
      heroTitle: "Suno Downloader",
      lead: "Вставьте общедоступную ссылку Suno и сохраните трек в исходном формате, MP3 или WAV. Входить в учётную запись Suno не нужно. Преобразование в MP3 или WAV происходит прямо в браузере.",
      linkHeading: "Ссылка на трек Suno",
      urlLabel: "Ссылка Suno",
      urlPlaceholder: "https://suno.com/s/... или https://suno.com/song/...",
      open: "Открыть",
      checkingButton: "Проверка…",
      hintIntro: "Поддерживаемые общедоступные ссылки:",
      hintPrivacy: "Закрытые треки не запрашиваются.",
      publicTrack: "ОБЩЕДОСТУПНЫЙ ТРЕК",
      defaultTrack: "Трек",
      formatAria: "Формат аудио",
      originalDescription: "Без перекодирования, быстрее всего",
      mp3Description: "192 кбит/с, преобразование в браузере",
      wavDescription: "16-битный PCM, преобразование в браузере",
      download: "Скачать",
      preparing: "Подготовка…",
      guideEyebrow: "КАК ПОЛЬЗОВАТЬСЯ",
      guideTitle: "Как скачать музыку из Suno",
      guideIntro: "Скопируйте общедоступную ссылку Suno. Suno Saver проверит трек, после чего можно выбрать формат и сохранить доступную запись.",
      stepPasteTitle: "Вставьте ссылку на трек",
      stepPasteText: "Скопируйте общедоступную ссылку Suno для публикации, песни или фрагмента (/s/, /song/ или /hook/) и вставьте её в поле выше.",
      stepChooseTitle: "Проверьте трек и выберите формат",
      stepChooseText: "Убедитесь, что найден нужный трек. Выберите «Оригинал», MP3 или WAV.",
      stepSaveTitle: "Сохраните файл",
      stepSaveText: "Скачайте доступную аудиозапись на устройство. При необходимости преобразование в MP3 или WAV выполняется в вашем браузере.",
      noteWhatTitle: "Конфиденциальность",
      noteWhatText: "На серверную часть отправляется только общедоступная ссылка Suno. Пароли, файлы cookie и токены учётной записи не запрашиваются. Аудиофайлы на сервере не сохраняются.",
      noteLimitsTitle: "Поддерживаемые ссылки и форматы",
      noteLimitsText: "Suno Saver принимает общедоступные ссылки для публикации, песни и фрагмента. Доступную запись можно сохранить в исходном формате или преобразовать воспроизводимое аудио в MP3 или WAV прямо в браузере.",
      noteRightsTitle: "Права и доступность записей",
      noteRightsText: "Скачивайте собственные композиции или записи, на использование которых у вас есть разрешение. Закрытые, удалённые и недоступные треки получить нельзя. Инструмент не изменяет условия лицензии и права на коммерческое использование.",
      faqTitle: "Частые вопросы",
      faqMp3Question: "Можно ли скачать музыку из Suno в MP3?",
      faqMp3Answer: "Да. Выберите MP3 для поддерживаемого общедоступного трека. Если нужно преобразовать запись, это произойдёт прямо в браузере.",
      faqLoginQuestion: "Нужно ли входить в Suno?",
      faqLoginAnswer: "Нет. Suno Saver работает с общедоступными ссылками и не запрашивает пароль Suno, файлы cookie, токены сессии или API.",
      faqLinksQuestion: "Какие ссылки Suno поддерживаются?",
      faqLinksAnswer: "Поддерживаются общедоступные ссылки suno.com вида /s/, /song/ и /hook/. Закрытые, удалённые или недоступные треки могут не скачиваться.",
      statusCheckingLink: "Проверка ссылки…",
      statusLoadingTrack: "Загрузка сведений о треке…",
      statusReady: "Трек найден. Выберите формат и скачайте файл.",
      statusLoadingAudio: "Загрузка аудио…",
      statusFileHanded: "Готово. Файл передан браузеру для сохранения.",
      progressLoadingOriginal: "Загрузка исходной записи…",
      progressSavingOriginal: "Сохранение исходного файла…",
      progressSavingMp3Original: "Сохранение MP3 без перекодирования…",
      progressDecoding: "Декодирование аудио…",
      progressCreatingWav: "Создание WAV…",
      progressCreatingMp3: "Создание MP3…",
      progressDone: "Готово",
      sourceNote: "Источник: {type} · Suno Mango · сервер расшифровывает поток при передаче, не сохраняя файл.",
      coverAlt: "Обложка: {title}",
      errorBackendNotConfigured: "Сервер Suno Saver пока не настроен.",
      errorEnterLink: "Вставьте ссылку на трек Suno.",
      errorLinkTooLong: "Ссылка слишком длинная.",
      errorInvalidLink: "Некорректная ссылка.",
      errorNeedSunoHttps: "Укажите обычную HTTPS-ссылку с сайта suno.com.",
      errorSupportedRoutes: "Поддерживаются ссылки вида /s/<код>, /song/<uuid> и /hook/<id>.",
      errorBackendUnreachable: "Не удалось подключиться к серверу Suno Saver.",
      errorBackendHttp: "Сервер вернул код HTTP {status}.",
      errorBackendInvalidResponse: "Сервер вернул некорректный ответ.",
      errorBackendInvalidTrack: "Сервер вернул некорректные сведения о треке.",
      errorTrackNotFound: "Не удалось найти трек по этой ссылке. Проверьте, открывается ли она без входа в Suno, или вставьте ссылку вида /song/<uuid>.",
      errorUnsupportedUrl: "Некорректная или неподдерживаемая ссылка Suno.",
      errorUntrustedOrigin: "Сервер принимает запросы только с опубликованной страницы Suno Saver.",
      errorAudioUnavailable: "Для этого трека не найден доступный аудиопоток.",
      errorMediaTooLarge: "Аудиофайл превышает допустимый размер.",
      errorRightsChanged: "Suno изменил формат прав доступа или шифрования аудиопотока. Нужно обновить Suno Saver.",
      errorMediaUntrusted: "Suno вернул неподдерживаемый адрес аудиопотока.",
      errorSunoTimeout: "Suno не ответил вовремя. Попробуйте ещё раз.",
      errorSunoNetwork: "Не удалось подключиться к Suno. Попробуйте ещё раз.",
      errorShareHttp: "Suno не разрешил открыть короткую ссылку.",
      errorClipInvalid: "Suno не вернул корректные общедоступные сведения о треке.",
      errorRightsHttp: "Suno не предоставил разрешение на воспроизведение этого трека.",
      errorMediaHttp: "Suno не вернул аудиопоток.",
      errorInternal: "Внутренняя ошибка Suno Saver. Попробуйте позже.",
      errorBackendGeneric: "Ошибка сервера{status}.",
      errorUnsupportedAudio: "Сервер вернул неподдерживаемый аудиопоток.",
      errorAudioFetch: "Не удалось получить аудио с сервера Suno Saver.",
      errorAudioTooLargeBrowser: "Аудиофайл слишком велик для обработки в этом браузере.",
      errorAudioLength: "Сервер сообщил некорректную длину аудиопотока.",
      errorDecodeUnsupported: "Этот браузер не поддерживает декодирование аудио.",
      errorDecodeFailed: "Браузер не смог декодировать исходную запись.",
      errorWavTooLong: "Запись слишком длинная для 16-битного PCM WAV.",
      errorMp3Codec: "Не удалось загрузить кодек MP3. Обновите страницу и попробуйте ещё раз.",
      errorUnknown: "Неизвестная ошибка."
    }
  };

  const listeners = new Set();

  function readStoredLanguage() {
    try {
      const value = localStorage.getItem('site-language');
      return value === 'ru' || value === 'en' ? value : null;
    } catch {
      return null;
    }
  }

  function detectLanguage() {
    const stored = readStoredLanguage();
    if (stored) return stored;
    const preferred = String(navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
    return preferred.startsWith('ru') ? 'ru' : 'en';
  }

  const fixedLanguage = document.documentElement.dataset?.fixedLang;
  let language = fixedLanguage || detectLanguage();

  function t(key, params = {}) {
    let value = translations[language]?.[key] ?? translations.en[key] ?? key;
    for (const [name, replacement] of Object.entries(params)) {
      value = value.replaceAll(`{${name}}`, String(replacement));
    }
    return value;
  }

  function applyDocumentLanguage() {
    document.documentElement.lang = language;
    for (const anchor of document.querySelectorAll('a[data-localized-link]')) {
      const match = /^\/(?:en|ru)(\/(?:[a-z0-9-]+\/)*)([?#][^\r\n]*)?$/.exec(anchor.getAttribute('href') || '');
      if (match) anchor.setAttribute('href', '/' + (language === 'ru' ? 'ru' : 'en') + match[1] + (match[2] || ''));
    }
    document.title = t('pageTitle');

    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t('pageDescription');

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = t('pageTitle');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = t('pageDescription');

    for (const element of document.querySelectorAll('[data-i18n]')) {
      element.textContent = t(element.dataset.i18n);
    }
    for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
      element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
    }
    for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
      element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    }

    const toggle = document.querySelector('#lang-toggle');
    if (toggle) {
      toggle.textContent = language === 'ru' ? 'EN' : 'RU';
      toggle.setAttribute(
        'aria-label',
        language === 'ru' ? 'Переключить на английский' : 'Switch to Russian'
      );
      toggle.title =
        language === 'ru' ? 'Переключить на английский' : 'Switch to Russian';
    }

    for (const listener of listeners) listener(language);
  }

  function setLanguage(next, persist = true) {
    if ((next !== 'ru' && next !== 'en') || (fixedLanguage && next !== fixedLanguage)) return;
    language = next;
    if (persist) {
      try {
        localStorage.setItem('site-language', language);
      } catch {
        // Language selection still works when storage is unavailable.
      }
    }
    applyDocumentLanguage();
  }

  function subscribe(listener) {
    if (typeof listener !== 'function') return () => {};
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  globalThis.SunoSaverI18n = {
    getLanguage: () => language,
    setLanguage,
    subscribe,
    t
  };

  document.querySelector('#lang-toggle')?.addEventListener('click', () => {
    setLanguage(language === 'ru' ? 'en' : 'ru');
  });

  applyDocumentLanguage();
})();
