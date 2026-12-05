(function () {
  var mb = document.querySelector('.hamburger');
  var nl = document.getElementById('navlinks');
  var drops = document.querySelectorAll('.has-drop');
  function closeDrops(except) {
    drops.forEach(function (li) {
      if (li !== except) {
        li.classList.remove('open');
        var b = li.querySelector('.navbtn');
        if (b) { b.setAttribute('aria-expanded', 'false'); }
      }
    });
  }
  if (mb && nl) {
    mb.addEventListener('click', function () {
      var open = nl.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
      mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
  document.querySelectorAll('.navbtn').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var li = b.parentNode;
      var open = li.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      closeDrops(li);
      e.stopPropagation();
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-drop')) { closeDrops(null); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrops(null);
      if (nl) { nl.classList.remove('open'); }
      if (mb) { mb.setAttribute('aria-expanded', 'false'); }
    }
  });
})();
