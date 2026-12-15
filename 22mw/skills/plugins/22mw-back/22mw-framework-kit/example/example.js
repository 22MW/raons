/* Solo para la página de ejemplo del 22MW Admin Kit: cómo se llama a la ventana, la confirmación y el mensaje. */
document.addEventListener('click', function (e) {
  'use strict';
  var b = e.target.closest('[data-ex]');
  if (!b) { return; }
  var what = b.getAttribute('data-ex');
  if (what === 'modal') {
    vfKit.modal.open({ title: 'Factura FAC-2026/0012', content: '<p>Contenido de la ventana. Se cierra con el aspa, con Escape o pulsando fuera.</p>', buttons: [{ label: 'Cerrar' }, { label: 'Descargar PDF', primary: true }] });
  } else if (what === 'confirm') {
    vfKit.confirm({ title: 'Borrar la numeración', text: 'Esto no se puede deshacer.', ok: 'Borrar', cancel: 'Cancelar', danger: true }).then(function (yes) {
      vfKit.toast(yes ? 'Has dicho que sí.' : 'Has cancelado.', yes ? 'success' : 'warning');
    });
  } else if (what === 'toast') {
    vfKit.toast('Ajustes guardados.', 'success');
  } else if (what === 'toast-error') {
    vfKit.toast('No se ha podido guardar.', 'error');
  } else if (what === 'side') {
    vfKit.modal.open({ side: true, title: 'Documento 7', content: '<p>Panel lateral: para ver el detalle de una fila sin salir de la lista. La cabecera y los botones se quedan quietos y el contenido se desplaza por dentro.</p>', buttons: [{ label: 'Cerrar' }, { label: 'Guardar', primary: true }] });
  } else if (what === 'guide') {
    vfKit.modal.open({ wide: true, title: 'Guía', content: '<h1>Cómo empezar</h1><p>Texto libre, como el de una guía escrita aparte.</p><h2>Pasos</h2><ol><li>Abre los ajustes.</li><li>Pega la clave: <code>ABCD-1234</code>.</li></ol><pre><code>[mi_plugin clave="ABCD-1234"]</code></pre><table><thead><tr><th>Opción</th><th>Qué hace</th></tr></thead><tbody><tr><td>clave</td><td>La de tu cuenta.</td></tr></tbody></table><blockquote>Si algo falla, mira el registro.</blockquote>', buttons: [{ label: 'Cerrar' }] });
  } else if (what === 'loading') {
    var zone = b.closest('.vf-card');
    vfKit.loading(zone, true);
    window.setTimeout(function () { vfKit.loading(zone, false); }, 2000);
  }
});

/* El gráfico de ejemplo: el kit pone la caja y los colores; el dibujo es de la pantalla. Al cambiar día o noche se repinta. */
(function () {
  'use strict';
  var DATA = [80, 96, 120, 104, 138, 151];
  var NAMES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
  function draw() {
    var canvas = document.getElementById('ex-chart');
    if (!canvas || !canvas.getContext || !window.vfKit || !vfKit.chartColors) { return; }
    var c = vfKit.chartColors(canvas);
    var ratio = window.devicePixelRatio || 1;
    var w = canvas.clientWidth; var h = canvas.clientHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    var g = canvas.getContext('2d');
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, w, h);
    var left = 36; var bottom = 24; var top = 8;
    var max = 160; var step = (w - left) / DATA.length; var bar = Math.min(48, step * 0.6);
    g.font = '12px ' + (c.font || 'sans-serif');
    g.textBaseline = 'middle';
    [0, 40, 80, 120, 160].forEach(function (v) {
      var y = top + (h - top - bottom) * (1 - v / max);
      g.fillStyle = c.grid; g.fillRect(left, Math.round(y), w - left, 2);
      g.fillStyle = c.muted; g.textAlign = 'right'; g.fillText(String(v), left - 8, y);
    });
    DATA.forEach(function (v, i) {
      var x = left + step * i + (step - bar) / 2;
      var y = top + (h - top - bottom) * (1 - v / max);
      g.fillStyle = c.accent; g.fillRect(x, y, bar, h - bottom - y);
      g.fillStyle = c.muted; g.textAlign = 'center'; g.fillText(NAMES[i], x + bar / 2, h - bottom / 2);
    });
  }
  document.addEventListener('DOMContentLoaded', draw);
  document.addEventListener('vf:theme', draw);
  window.addEventListener('resize', draw);
}());
