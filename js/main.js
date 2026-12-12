/* ============================================================
   Alex.Dev portfolio — small page scripts
   1. Mobile menu
   2. Project filters
   3. Contact form check + success page
   4. Project detail: read ?id= from the link (optional data)
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 2. project filters ---------- */
  var chips = document.querySelectorAll('.chip[data-filter]');
  var cards = document.querySelectorAll('.card[data-category]');

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var filter = chip.getAttribute('data-filter');

      chips.forEach(function (c) {
        c.classList.toggle('is-active', c === chip);
      });

      cards.forEach(function (card) {
        var cats = (card.getAttribute('data-category') || '').split(/\s+/);
        var show = filter === 'all' || cats.indexOf(filter) !== -1;
        card.style.display = show ? '' : 'none';
      });

      var pager = document.querySelector('.pagination');
      if (pager) pager.style.display = filter === 'all' ? '' : 'none';
    });
  });

  /* ---------- 3. contact form ---------- */
  var form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', function (event) {
      var note = document.getElementById('form-note');
      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var message = form.querySelector('#message');

      var missing = [];
      if (!name.value.trim()) missing.push('Name');
      if (!email.value.trim()) missing.push('Email');
      if (!message.value.trim()) missing.push('Message');

      if (missing.length) {
        event.preventDefault();
        if (note) note.textContent = 'Please fill in: ' + missing.join(', ') + '.';
        (missing[0] === 'Name' ? name : missing[0] === 'Email' ? email : message).focus();
        return;
      }

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) {
        event.preventDefault();
        if (note) note.textContent = 'Please enter a valid email address.';
        email.focus();
        return;
      }

      /* No server is connected yet. The form opens success.html.
         To send real messages, post the form to a form service instead. */
      if (note) note.textContent = 'Sending…';
    });
  }

  /* ---------- 4. project detail data ---------- */
  var PROJECTS = {
    ecommerce: {
      title: 'E-Commerce Dashboard',
      type: 'Web App',
      desc: 'A comprehensive analytics and inventory management dashboard built for online retailers. Features real-time sales tracking, customer segmentation, automated inventory alerts, and a modular reporting system with dark/light mode support.',
      stack: ['React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Shopify'],
      features: [
        'Real-time data visualization charts',
        'Role-based access control (RBAC)',
        'Exportable CSV & PDF reports'
      ]
    },
    tasks: {
      title: 'Task Management App',
      type: 'Mobile',
      desc: 'A minimalist kanban board application designed to boost productivity for remote teams. Drag-and-drop boards, offline sync, and a clean focus mode.',
      stack: ['Vue.js', 'Firebase'],
      features: [
        'Drag-and-drop kanban boards',
        'Offline mode with sync',
        'Team activity feed'
      ]
    },
    writing: {
      title: 'AI Writing Assistant',
      type: 'Web App',
      desc: 'An intelligent text generation tool that helps copywriters brainstorm ideas and polish content with short, clear suggestions.',
      stack: ['Next.js', 'OpenAI API'],
      features: [
        'Idea brainstorming prompts',
        'Tone and grammar polish',
        'Saved drafts and history'
      ]
    },
    crypto: {
      title: 'Crypto Portfolio Tracker',
      type: 'Web App',
      desc: 'Track digital assets, monitor market trends, and calculate portfolio performance in real time with live price charts.',
      stack: ['React', 'CoinGecko API'],
      features: [
        'Live price charts',
        'Profit and loss summary',
        'Watchlist alerts'
      ]
    },
    recipe: {
      title: 'Recipe Discovery Platform',
      type: 'Design System',
      desc: 'A social recipe sharing site featuring ingredient search, nutritional info, and meal planning for busy home cooks.',
      stack: ['TypeScript', 'Node.js'],
      features: [
        'Ingredient-based search',
        'Nutritional info cards',
        'Weekly meal planner'
      ]
    },
    design: {
      title: 'Minimalist Design System',
      type: 'Design System',
      desc: 'An open-source UI component library built for accessibility and extreme simplicity, with clear docs in Storybook.',
      stack: ['HTML/CSS', 'Storybook'],
      features: [
        'Accessible components',
        'Design tokens',
        'Storybook documentation'
      ]
    }
  };

  var titleEl = document.getElementById('project-title');
  if (titleEl) {
    var key = new URLSearchParams(window.location.search).get('id');
    var data = PROJECTS[key] || PROJECTS.ecommerce;

    document.title = data.title + ' — Alex.Dev';

    titleEl.innerHTML = '';
    titleEl.appendChild(document.createTextNode(data.title + ' '));
    var badge = document.createElement('span');
    badge.className = 'tag';
    badge.textContent = data.type;
    titleEl.appendChild(badge);

    document.getElementById('project-desc').textContent = data.desc;

    var stack = document.getElementById('project-stack');
    stack.innerHTML = '';
    data.stack.forEach(function (item) {
      var span = document.createElement('span');
      span.className = 'tag';
      span.textContent = item;
      stack.appendChild(span);
    });

    var features = document.getElementById('project-features');
    features.innerHTML = '';
    data.features.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      features.appendChild(li);
    });
  }
})();
