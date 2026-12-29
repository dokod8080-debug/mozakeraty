/* Web-only "download the app" line.
   A thin single line at the very top of the page, part of the layout (it pushes
   the app down by its own small height), no overlay, no close button.
   Only the web copy of the app loads this file; the Android build opens its own
   assets/app.html and never requests it. */
(function () {
  function build() {
    if (!document.body || document.getElementById('ezApkLine')) return;

    var line = document.createElement('a');
    line.id = 'ezApkLine';
    line.href = './mozakeraty-352.apk';
    line.setAttribute('download', 'mozakeraty.apk');
    line.setAttribute('dir', 'rtl');
    line.textContent = 'تنزيل التطبيق';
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
      'letter-spacing:.2px',
      'white-space:nowrap',
      'overflow:hidden',
      'text-overflow:ellipsis',
      'position:relative',
      'z-index:5'
    ].join(';');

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
