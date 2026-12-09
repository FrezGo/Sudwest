// Altersabfrage: wird im <head> geladen, damit die Seite nicht kurz aufblitzt.
(function () {
  var KEY = 'sudwest-age-ok';
  var ok = false;
  try { ok = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (ok) return;

  var root = document.documentElement;
  root.classList.add('agegate-open');

  document.addEventListener('DOMContentLoaded', function () {
    var gate = document.getElementById('agegate');
    if (!gate) { root.classList.remove('agegate-open'); return; }

    var yes = document.getElementById('agegate-yes');
    var no = document.getElementById('agegate-no');
    yes.focus();

    yes.addEventListener('click', function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      root.classList.remove('agegate-open');
    });

    no.addEventListener('click', function () {
      document.getElementById('agegate-ask').hidden = true;
      document.getElementById('agegate-denied').hidden = false;
    });
  });
})();
