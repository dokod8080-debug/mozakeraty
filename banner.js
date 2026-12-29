/* Web-only contact line at the top of the page.
   A thin single line, part of the layout (it pushes the app down by its own
   small height), no overlay, no download link.
   Only the web copy of the app loads this file; the Android build opens its own
   assets/app.html and never requests it. */
(function () {
  var PHONE_DISPLAY = '01515812781';
  var WA = 'https://wa.me/201515812781';

  function build() {
    if (!document.body || document.getElementById('ezContactLine')) return;

    var line = document.createElement('a');
    line.id = 'ezContactLine';
    line.href = WA;
    line.target = '_blank';
    line.rel = 'noopener';
    line.setAttribute('dir', 'rtl');
    line.setAttribute('aria-label', 'للحصول على التطبيق على واتساب ' + PHONE_DISPLAY);
    line.style.cssText = [
      'display:block',
      'width:100%',
      'box-sizing:border-box',
      'margin:0',
      'padding:5px 10px',
      'padding-top:calc(5px + env(safe-area-inset-top,0px))',
      'background:linear-gradient(135deg,#0E9384,#0B7A6E)',
      'color:#fff',
      'font:600 12px/1.3 "Cairo","Tajawal","Noto Kufi Arabic",system-ui,-apple-system,"Segoe UI",Roboto,Tahoma,Arial,sans-serif',
      'text-align:center',
      'text-decoration:none',
      'white-space:nowrap',
      'overflow:hidden',
      'text-overflow:ellipsis',
      'position:relative',
      'z-index:5'
    ].join(';');

    line.innerHTML =
      '<span>للحصول على التطبيق</span>' +
      '<span style="opacity:.75;margin:0 6px">·</span>' +
      '<span dir="ltr" style="display:inline-block;letter-spacing:.4px">' + PHONE_DISPLAY + '</span>';

    document.body.insertBefore(line, document.body.firstChild);

    var apps = document.querySelectorAll('.app');
    function fit() {
      var h = line.offsetHeight || 0;
      for (var i = 0; i < apps.length; i++) {
        apps[i].style.height = 'calc(100dvh - ' + h + 'px)';
        apps[i].style.maxHeight = 'calc(100dvh - ' + h + 'px)';
      }
    }
    fit();
    window.addEventListener('resize', fit);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
