/* The Morning Button
 * Reads story.json and shows it when the button is pressed.
 * The only thing stored is which story this device has already seen
 * (in localStorage, on the device itself). Nothing is sent anywhere.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'morning-button-seen';
  var COME_BACK = "That's today's good news. Come back tomorrow.";
  var LOAD_FAILED = "Sorry, the good news didn't load. Please check your connection and try again.";

  var button = document.getElementById('press');
  var label = document.getElementById('press-label');
  var message = document.getElementById('message');
  var article = document.getElementById('story');
  var revealed = false;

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
    return date.toLocaleDateString('en-GB', options);
  }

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
        return data;
      })
      .catch(function () {
        return null;
      });
  }

  function seenKey(story) {
    return story.date + ' ' + story.link;
  }

  function remember(story) {
    try { localStorage.setItem(STORAGE_KEY, seenKey(story)); } catch (e) { /* private mode */ }
  }

  function alreadySeen(story) {
    try { return localStorage.getItem(STORAGE_KEY) === seenKey(story); } catch (e) { return false; }
  }

  function say(text) {
    // Clear first so screen readers announce the same message again.
    message.textContent = '';
    window.setTimeout(function () { message.textContent = text; }, 60);
  }

  function show(story, isNew) {
    // People west of Rome may still be on "yesterday" when the story arrives.
    var isCurrent = story.date >= localToday();
    document.getElementById('story-day').textContent =
      (isCurrent ? 'Today · ' : '') + formatDate(story.date, true);
    document.getElementById('story-title').textContent = story.title;
    document.getElementById('story-summary').textContent = story.summary;
    document.getElementById('story-source').textContent = story.source;
    var published = document.getElementById('story-published');
    published.textContent = formatDate(story.published, false);
    published.setAttribute('datetime', story.published);
    document.getElementById('story-note').hidden = isCurrent;
    document.getElementById('story-link').href = story.link;

    article.hidden = false;
    if (isNew) article.classList.add('is-new');
    revealed = true;
    label.textContent = 'One more?';
  }

  var loading = load();

  button.addEventListener('click', function () {
    if (revealed) {
      say(COME_BACK);
      return;
    }
    button.setAttribute('aria-busy', 'true');
    loading
      .then(function (story) {
        if (story) return story;
        loading = load(); // try once more, e.g. after a network hiccup
        return loading;
      })
      .then(function (story) {
        button.removeAttribute('aria-busy');
        if (!story) {
          say(LOAD_FAILED);
          return;
        }
        message.textContent = '';
        show(story, true);
        remember(story);
        document.getElementById('story-title').focus();
      });
  });

  // Coming back later the same day: the story is already open.
  loading.then(function (story) {
    if (story && alreadySeen(story) && !revealed) show(story, false);
  });
})();
