// Shared by the Soundburst pages: theme toggle (remembered across pages) and mobile nav.
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  function apply(theme) {
    if (theme === 'blue') {
      root.setAttribute('data-theme', 'blue');
      if (toggle) toggle.title = 'Switch to olive theme';
    } else {
      root.removeAttribute('data-theme');
      if (toggle) toggle.title = 'Switch to navy theme';
    }
  }
  apply(root.getAttribute('data-theme') === 'blue' ? 'blue' : 'olive');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'blue' ? 'olive' : 'blue';
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.innerHTML = open ? '<i class="fa fa-times"></i>' : '<i class="fa fa-bars"></i>';
    });
  }
})();
