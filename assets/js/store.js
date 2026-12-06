/* Shared helpers: localStorage safety, price formatting, toast. */
'use strict';

window.MPA = window.MPA || {};

MPA.storage = (function () {
  const PREFIX = 'mpa:';

  function read(key, fallback) {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function remove(key) {
    try {
      window.localStorage.removeItem(PREFIX + key);
    } catch (error) {
      /* storage unavailable — nothing to clean up */
    }
  }

  return { read, write, remove };
})();

MPA.formatPrice = function (value) {
  return '₹' + Number(value).toLocaleString('en-IN');
};

MPA.makeReference = function (prefix) {
  const random = Math.floor(Math.random() * 9000) + 1000;
  return 'MPA-' + prefix + '-' + random;
};

MPA.toast = (function () {
  const node = document.getElementById('toast');
  let timer = null;

  return function (message) {
    if (!node) return;
    node.textContent = message;
    node.hidden = false;
    requestAnimationFrame(function () { node.classList.add('is-visible'); });

    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      node.classList.remove('is-visible');
      window.setTimeout(function () { node.hidden = true; }, 220);
    }, 2600);
  };
})();
