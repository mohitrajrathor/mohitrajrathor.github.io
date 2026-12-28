/* Contact: big email letters roll up on hover (fine pointers, motion allowed). */
(function () {
  var el = document.querySelector('.ct-email__t');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var text = el.textContent;
  el.setAttribute('aria-hidden', 'true');
  el.textContent = '';
  Array.prototype.forEach.call(text, function (c, i) {
    var w = document.createElement('span'); w.className = 'ct-ch'; w.style.setProperty('--i', i);
    var a = document.createElement('span'); a.textContent = c;
    var b = document.createElement('span'); b.textContent = c;
    w.appendChild(a); w.appendChild(b); el.appendChild(w);
  });
})();
