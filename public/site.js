// Cursia: interacciones del rediseño 2027 (campus de ejemplo, galería, precio por horas)
(function () {
  'use strict';

  // ---------- Campus de ejemplo: el visitante le pone nombre y color ----------
  var BASE = ['Matemáticas', 'Lengua Castellana', 'Ciencias Naturales', 'Ciencias Sociales', 'Inglés',
    'Ética y Religión', 'Artística y Educación Física', 'Tecnología e Informática'];
  var EXTRA = ['Física', 'Química', 'Filosofía', 'Ciencias Políticas y Económicas'];

  document.querySelectorAll('.campus').forEach(function (campus) {
    var input = campus.querySelector('input[type=text]');
    var names = campus.querySelectorAll('[data-name]');
    var crest = campus.querySelector('.campus-crest');
    var home = campus.querySelector('[data-view=grades]');
    var detail = campus.querySelector('[data-view=subjects]');
    var opener = null;

    input.addEventListener('input', function () {
      var name = input.value.trim() || 'Tu institución';
      names.forEach(function (el) { el.textContent = name; });
      var words = name.split(/\s+/).filter(function (w) { return w.length > 2; });
      crest.textContent = (words.length ? words : [name]).slice(0, 2)
        .map(function (w) { return w.charAt(0); }).join('').toUpperCase();
    });

    campus.querySelectorAll('.swatches input').forEach(function (radio) {
      radio.addEventListener('change', function () { campus.style.setProperty('--c', radio.value); });
    });

    campus.querySelectorAll('.grade').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var grade = Number(btn.dataset.grade);
        var list = grade >= 10 ? BASE.concat(EXTRA) : BASE;
        detail.querySelector('h3').textContent = 'Grado ' + grade + '°';
        detail.querySelector('p').textContent = list.length + ' materias';
        var ul = detail.querySelector('ul');
        ul.textContent = '';
        list.forEach(function (subject) {
          var li = document.createElement('li');
          li.textContent = subject;
          ul.appendChild(li);
        });
        opener = btn;
        home.hidden = true;
        detail.hidden = false;
        detail.querySelector('.campus-back').focus({ preventScroll: true });
      });
    });
    detail.querySelector('.campus-back').addEventListener('click', function () {
      detail.hidden = true;
      home.hidden = false;
      if (opener) opener.focus({ preventScroll: true });
    });
  });

  // ---------- Galería ----------
  document.querySelectorAll('[data-gallery]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var gallery = document.getElementById('galeria');
      var step = gallery.querySelector('figure').getBoundingClientRect().width + 20;
      gallery.scrollBy({ left: step * Number(btn.dataset.gallery), behavior: 'smooth' });
    });
  });

  // ---------- Precio por horas ----------
  var hours = document.getElementById('quoteHours');
  if (hours) {
    var courses = document.getElementById('quoteCourses');
    var RATE = 20000;       // COP por hora de curso
    var PILOT_MAX = 800000; // tope del piloto, hasta 60 horas en total y máximo 2 cursos
    var cop = function (n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var paint = function (el) {
      var pct = (el.value - el.min) / (el.max - el.min) * 100;
      el.style.background = 'linear-gradient(to right, var(--violet) ' + pct + '%, var(--border-2) ' + pct + '%)';
    };
    var update = function () {
      var h = Number(hours.value);
      var n = Number(courses.value);
      var total = h * n * RATE;
      document.getElementById('quoteHoursOut').textContent = h + ' h';
      document.getElementById('quoteCoursesOut').textContent = n;
      document.getElementById('quoteTotal').textContent = cop(total);
      document.getElementById('quoteDetail').textContent =
        (n === 1 ? '1 curso' : n + ' cursos') + ' de ' + h + ' horas, a ' + cop(RATE) + ' por hora de curso.';
      var pilot = document.getElementById('quotePilot');
      pilot.textContent = '';
      var b = document.createElement('b');
      if (h * n <= 60 && n <= 2) {
        b.textContent = 'Como piloto: ' + cop(Math.min(total, PILOT_MAX)) + '. ';
        pilot.append(b, 'Una sola vez por institución.');
      } else {
        b.textContent = '¿Primera vez con Cursia? ';
        pilot.append(b, 'Empieza con un piloto de hasta 60 horas por ' + cop(PILOT_MAX) + '.');
      }
      paint(hours);
      paint(courses);
    };
    hours.addEventListener('input', update);
    courses.addEventListener('input', update);
    update();
  }
})();
