/* The Morning Button
 * Reads story.json, which holds up to 10 stories for the day, best first. Every
 * visit starts with the button; each press shows the next story, in the reader's
 * language, and after the last one the page says to come back tomorrow.
 * The only thing stored is the chosen language (in localStorage, on the device
 * itself). Nothing is sent anywhere.
 */
(function () {
  'use strict';

  var OLD_SEEN_KEY = 'morning-button-seen'; // no longer used; removed from devices that still have it
  var LANG_KEY = 'morning-button-lang';
  var ORIGINAL = 'en';
  var MAX_STORIES = 10;
  var I18N = window.MORNING_I18N || {};
  var ENGLISH = { // used if i18n.js could not load
    press: "Press for today's good news",
    more: 'One more?',
    count: '{n} of {total}',
    comeBack: "That's all of today's good news. Come back tomorrow.",
    loadFailed: "Sorry, the good news didn't load. Please check your connection and try again.",
    today: 'Today',
    meta: 'From {source}, published {date}',
    note: 'These are the most recent stories. New ones usually arrive each morning.',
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

  var stories = []; // today's stories, best first
  var shown = -1;   // which story is on screen; -1 before the first press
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
    // English, plus every language that has page texts and (once loaded) translated stories.
    var codes = [ORIGINAL];
    Object.keys(I18N).forEach(function (code) {
      var translated = stories.some(function (s) { return hasTranslation(s, code); });
      if (code !== ORIGINAL && (!stories.length || translated)) codes.push(code);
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
    label.textContent = t(shown >= 0 ? 'more' : 'press');
    if (shown >= 0) render(stories[shown]);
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

  function isValidStory(s) {
    return !!s &&
      isText(s.title, 300) && isText(s.summary, 700) && isText(s.source, 80) &&
      /^\d{4}-\d{2}-\d{2}$/.test(s.published) && /^https?:\/\/[^\s"'<>]+$/.test(s.link);
  }

  function storiesFrom(data) {
    // { date, stories: [...] }; an older story.json held a single story instead.
    if (data && !Array.isArray(data.stories) && data.title) data = { date: data.date, stories: [data] };
    if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data.date) || !Array.isArray(data.stories)) return [];
    return data.stories.filter(isValidStory).slice(0, MAX_STORIES).map(function (s) {
      s.date = data.date;
      return s;
    });
  }

  function load() {
    return fetch('story.json', { cache: 'no-cache' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        var list = storiesFrom(data);
        if (!list.length) throw new Error('story.json is not valid');
        stories = list;
        return list;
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
    var day = (isCurrent ? t('today') + ' · ' : '') + formatDate(s.date, true);
    if (stories.length > 1) {
      var count = t('count').replace('{n}', String(shown + 1)).replace('{total}', String(stories.length));
      day += ' · ' + count.replace(/ /g, '\u00a0'); // keep "2 of 10" on one line
    }
    byId('story-day').textContent = day;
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

  function show(index) {
    shown = index;
    render(stories[index]);
    article.hidden = false;
    article.classList.remove('is-new');
    void article.offsetWidth; // restart the fade-in for every new story
    article.classList.add('is-new');
    label.textContent = t('more');
    byId('story-title').focus();
  }

  function clearMessage() {
    shownMessage = null;
    message.textContent = '';
  }

  function say(key) {
    // Clear first so screen readers announce the same message again.
    shownMessage = key;
    message.textContent = '';
    window.setTimeout(function () { message.textContent = t(key); }, 60);
  }

  function storyLoaded(list) {
    if (!list) return;
    var list = availableLanguages();
    if (list.indexOf(lang) === -1) lang = preferredLanguage();
    buildPicker();
    applyLanguage(lang);
  }

  // --- start -------------------------------------------------------------------
  try { localStorage.removeItem(OLD_SEEN_KEY); } catch (e) { /* private mode */ }
  lang = preferredLanguage();
  buildPicker();
  applyLanguage(lang);

  var loading = load();
  loading.then(storyLoaded);

  picker.addEventListener('change', function () {
    try { localStorage.setItem(LANG_KEY, picker.value); } catch (e) { /* private mode */ }
    applyLanguage(picker.value);
  });

  button.addEventListener('click', function () {
    if (shown >= 0) {
      if (shown < stories.length - 1) {
        clearMessage();
        show(shown + 1);
      } else {
        say('comeBack'); // that was the last story of the day
      }
      return;
    }
    button.setAttribute('aria-busy', 'true');
    loading
      .then(function (list) {
        if (list) return list;
        loading = load(); // try once more, e.g. after a network hiccup
        return loading.then(function (again) { storyLoaded(again); return again; });
      })
      .then(function (list) {
        button.removeAttribute('aria-busy');
        if (!list) {
          say('loadFailed');
          return;
        }
        clearMessage();
        show(0);
      });
  });
})();
