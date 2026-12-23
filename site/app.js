/* The Morning Button
 * Reads story.json and shows it when the button is pressed, in the reader's language.
 * The only things stored are which story this device has already seen and the
 * chosen language (in localStorage, on the device itself). Nothing is sent anywhere.
 */
(function () {
  'use strict';

  var SEEN_KEY = 'morning-button-seen';
  var LANG_KEY = 'morning-button-lang';
  var ORIGINAL = 'en';
  var I18N = window.MORNING_I18N || {};
  var ENGLISH = { // used if i18n.js could not load
    press: "Press for today's good news",
    more: 'One more?',
    comeBack: "That's today's good news. Come back tomorrow.",
    loadFailed: "Sorry, the good news didn't load. Please check your connection and try again.",
    today: 'Today',
    meta: 'From {source}, published {date}',
    note: 'This is the most recent story. A new one usually arrives each morning.',
    read: 'Read the full story',
    readHidden: "on the publisher's website",
    language: 'Language'
  };

  var button = byId('press');
  var label = byId('press-label');
  var message = byId('message');
  var article = byId('story');
  var picker = byId('lang');
  var pickerBox = byId('lang-picker');

  var story = null;
  var revealed = false;
  var shownMessage = null;
  var lang = ORIGINAL;

  function byId(id) {
    return document.getElementById(id);
  }

  // --- language helpers ------------------------------------------------------
  function t(key) {
    var entry = I18N[lang] || I18N[ORIGINAL];
    var english = I18N[ORIGINAL] ? I18N[ORIGINAL].strings : ENGLISH;
    return (entry && entry.strings[key]) || english[key] || ENGLISH[key] || '';
  }

  function locale(code) {
    return (I18N[code] && I18N[code].locale) || code;
  }

  function hasTranslation(s, code) {
    var tr = s && s.translations && s.translations[code];
    return !!tr && isText(tr.title, 400) && isText(tr.summary, 1200);
  }

  function availableLanguages() {
    // English, plus every language that has page texts and (once loaded) a translated story.
    var codes = [ORIGINAL];
    Object.keys(I18N).forEach(function (code) {
      if (code !== ORIGINAL && (!story || hasTranslation(story, code))) codes.push(code);
    });
    return codes;
  }

  function preferredLanguage() {
    var list = availableLanguages();
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* private mode */ }
    if (saved && list.indexOf(saved) !== -1) return saved;
    var wanted = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < wanted.length; i++) {
      var base = String(wanted[i]).toLowerCase().split('-')[0];
      if (list.indexOf(base) !== -1) return base;
    }
    return ORIGINAL;
  }

  function buildPicker() {
    var list = availableLanguages();
    picker.textContent = '';
    list.forEach(function (code) {
      var option = document.createElement('option');
      option.value = code;
      option.lang = locale(code);
      option.textContent = (I18N[code] && I18N[code].name) || 'English';
      picker.appendChild(option);
    });
    picker.value = lang;
    pickerBox.hidden = list.length < 2;
  }

  function applyLanguage(code) {
    lang = code;
    var entry = I18N[code] || {};
    document.documentElement.lang = locale(code);
    document.documentElement.dir = entry.dir === 'rtl' ? 'rtl' : 'ltr';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var text = t(nodes[i].getAttribute('data-i18n'));
      if (text) nodes[i].textContent = text;
    }
    byId('lang-label').textContent = t('language');
    label.textContent = t(revealed ? 'more' : 'press');
    if (revealed && story) render(story);
    if (shownMessage) message.textContent = t(shownMessage);
    if (picker.value !== code) picker.value = code;
  }

  // --- dates -------------------------------------------------------------------
  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function localToday() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function formatDate(iso, withWeekday) {
    var p = iso.split('-');
    var date = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    var options = { day: 'numeric', month: 'long', year: 'numeric' };
    if (withWeekday) options.weekday = 'long';
    try {
      return date.toLocaleDateString(locale(lang), options);
    } catch (e) {
      return date.toLocaleDateString('en-GB', options);
    }
  }

  // --- the story ---------------------------------------------------------------
  function isText(value, max) {
    return typeof value === 'string' && value.trim() !== '' && value.length <= max;
  }

  function isValid(s) {
    return !!s &&
      isText(s.title, 300) && isText(s.summary, 700) && isText(s.source, 80) &&
      /^\d{4}-\d{2}-\d{2}$/.test(s.date) && /^\d{4}-\d{2}-\d{2}$/.test(s.published) &&
      /^https?:\/\/[^\s"'<>]+$/.test(s.link);
  }

  function load() {
    return fetch('story.json', { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        if (!isValid(data)) throw new Error('story.json is not valid');
        story = data;
        return data;
      })
      .catch(function () {
        return null;
      });
  }

  function fillMeta(element, s) {
    // "From {source}, published {date}", in the order each language needs.
    element.textContent = '';
    t('meta').split(/(\{source\}|\{date\})/).forEach(function (part) {
      var node;
      if (part === '{source}') {
        node = document.createElement('bdi');
        node.className = 'story-source';
        node.textContent = s.source;
      } else if (part === '{date}') {
        node = document.createElement('time');
        node.setAttribute('datetime', s.published);
        node.textContent = formatDate(s.published, false);
      } else if (part) {
        node = document.createTextNode(part);
      }
      if (node) element.appendChild(node);
    });
  }

  function render(s) {
    var tr = lang !== ORIGINAL && hasTranslation(s, lang) ? s.translations[lang] : null;
    var textLang = tr ? locale(lang) : 'en';
    var isCurrent = s.date >= localToday(); // people west of Rome may still be on "yesterday"
    var title = byId('story-title');
    var summary = byId('story-summary');
    byId('story-day').textContent = (isCurrent ? t('today') + ' · ' : '') + formatDate(s.date, true);
    title.textContent = tr ? tr.title : s.title;
    title.lang = textLang;
    summary.textContent = tr ? tr.summary : s.summary;
    summary.lang = textLang;
    fillMeta(byId('story-meta'), s);
    byId('story-note').textContent = t('note');
    byId('story-note').hidden = isCurrent;
    byId('story-link').href = s.link;
    byId('read-text').textContent = t('read');
    byId('read-hidden').textContent = ' ' + t('readHidden');
  }

  function show(s, isNew) {
    render(s);
    article.hidden = false;
    if (isNew) article.classList.add('is-new');
    revealed = true;
    label.textContent = t('more');
  }

  function seenKey(s) {
    return s.date + ' ' + s.link;
  }

  function remember(s) {
    try { localStorage.setItem(SEEN_KEY, seenKey(s)); } catch (e) { /* private mode */ }
  }

  function alreadySeen(s) {
    try { return localStorage.getItem(SEEN_KEY) === seenKey(s); } catch (e) { return false; }
  }

  function say(key) {
    // Clear first so screen readers announce the same message again.
    shownMessage = key;
    message.textContent = '';
    window.setTimeout(function () { message.textContent = t(key); }, 60);
  }

  function storyLoaded(s) {
    if (!s) return;
    var list = availableLanguages();
    if (list.indexOf(lang) === -1) lang = preferredLanguage();
    buildPicker();
    applyLanguage(lang);
  }

  // --- start -------------------------------------------------------------------
  lang = preferredLanguage();
  buildPicker();
  applyLanguage(lang);

  var loading = load();
  loading.then(function (s) {
    storyLoaded(s);
    if (s && alreadySeen(s) && !revealed) show(s, false); // coming back later the same day
  });

  picker.addEventListener('change', function () {
    try { localStorage.setItem(LANG_KEY, picker.value); } catch (e) { /* private mode */ }
    applyLanguage(picker.value);
  });

  button.addEventListener('click', function () {
    if (revealed) {
      say('comeBack');
      return;
    }
    button.setAttribute('aria-busy', 'true');
    loading
      .then(function (s) {
        if (s) return s;
        loading = load(); // try once more, e.g. after a network hiccup
        return loading.then(function (again) { storyLoaded(again); return again; });
      })
      .then(function (s) {
        button.removeAttribute('aria-busy');
        if (!s) {
          say('loadFailed');
          return;
        }
        shownMessage = null;
        message.textContent = '';
        show(s, true);
        remember(s);
        byId('story-title').focus();
      });
  });
})();
