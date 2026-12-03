// Frames exercise drawings so the figure fills the box.
// Each drawing is a square image with the figure in a horizontal band and empty
// space above and below. assets/drawing-fit.js (scripts/build_drawing_fit.py) records
// that band, so a wide box can crop the empty space with object-fit: cover and still
// show the whole figure. Drawings that would be clipped fall back to object-contain.
(function (root) {
  var PAD = 0.04;

  // aspect = frame width / height. Returns { cls, style } for an <img>.
  root.pwFigureFit = function (src, aspect) {
    var fit = (root.PW_DRAWING_FIT || {})[String(src)];
    var a = Number(aspect) || 4 / 3;
    if (!fit || a <= 1) return { cls: "object-contain", style: "" };
    var top = Math.max(0, fit[0] - PAD);
    var bottom = Math.min(1, fit[1] + PAD);
    var band = 1 / a;
    if (bottom - top > band) return { cls: "object-contain", style: "" };
    var start = Math.min(Math.max((top + bottom) / 2 - band / 2, 0), 1 - band);
    var y = (start / (1 - band)) * 100;
    return { cls: "object-cover", style: "object-position:50% " + y.toFixed(1) + "%" };
  };

  // Called when an image falls back to a generated placeholder: show it whole.
  root.pwResetFigureFit = function (img) {
    if (!img) return;
    img.style.objectPosition = "";
    img.classList.remove("object-cover");
    img.classList.add("object-contain");
  };
})(window);
