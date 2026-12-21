/* Дом Эвениуса — небольшие интерактивные штуки */
(function () {
  'use strict';

  // Бургер-меню (мобильная версия)
  var nav = document.getElementById('nav');
  var burger = nav && nav.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Поиск по названию в афише / новостях / кафе
  var grid = document.querySelector('[data-filter]');
  var form = document.querySelector('.filters');
  if (grid && form) {
    var input = form.querySelector('input');
    var empty = grid.querySelector('.empty');
    var run = function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      grid.querySelectorAll('.card').forEach(function (c) {
        var t = (c.querySelector('.card__t') || {}).textContent || '';
        var ok = !q || t.toLowerCase().indexOf(q) !== -1;
        c.classList.toggle('is-hidden', !ok);
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    form.addEventListener('submit', run);
    input.addEventListener('input', run);
  }

  // История: «аккордеон» справа от фото и переключатель годов
  var accBtns = document.querySelectorAll('.acc button');
  var accBody = document.querySelector('.acc__body');
  accBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var active = b.classList.contains('is-active');
      accBtns.forEach(function (x) { x.classList.remove('is-active'); });
      if (!active) { b.classList.add('is-active'); }
      if (accBody) accBody.classList.toggle('is-open', !active && b.dataset.acc === '1');
    });
  });
  var years = document.querySelectorAll('.years button');
  years.forEach(function (y) {
    y.addEventListener('click', function () {
      years.forEach(function (x) { x.classList.remove('is-active'); });
      y.classList.add('is-active');
    });
  });
})();
