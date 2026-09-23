#target photoshop
#include "../lib/common.jsxinc"
// Add Watermark
// Adds a text watermark sized relative to the image, placed in a chosen corner.

app.bringToFront();

PP.run('Add Watermark', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Watermark', [
        { key: 'text', label: 'Text', value: '\u00A9 Your Name', chars: 25 },
        { key: 'size', label: 'Size (% of width)', value: 3, chars: 6 },
        { key: 'opacity', label: 'Opacity (%)', value: 60, chars: 6 },
        { key: 'corner', label: 'Corner (TL/TR/BL/BR/C)', value: 'BR', chars: 4 }
    ]);
    if (!r) PP.cancel();
    if (!r.text) throw new Error('Watermark text is empty.');
    var W = doc.width.as('px'), H = doc.height.as('px');
    var sizePx = W * PP.num(r.size, 'Size', 0.5, 50) / 100;
    var margin = Math.round(Math.min(W, H) * 0.03);

    doc.activeLayer = doc.layers[0];
    var l = doc.artLayers.add();
    l.kind = LayerKind.TEXT;
    l.name = 'Watermark';
    var t = l.textItem;
    t.contents = r.text;
    // textItem.size is in points; convert px -> pt using the document resolution
    t.size = new UnitValue(sizePx * 72 / doc.resolution, 'pt');
    t.color = PP.rgb(255, 255, 255);
    l.opacity = PP.num(r.opacity, 'Opacity', 1, 100);

    // position from the rendered bounds so every corner lines up exactly
    var b = l.bounds, w = b[2].as('px') - b[0].as('px'), h = b[3].as('px') - b[1].as('px');
    var c = String(r.corner).toUpperCase(), x, y;
    x = c.indexOf('L') >= 0 ? margin : c.indexOf('R') >= 0 ? W - w - margin : (W - w) / 2;
    y = c.indexOf('T') >= 0 ? margin : c.indexOf('B') >= 0 ? H - h - margin : (H - h) / 2;
    l.translate(PP.px(x - b[0].as('px')), PP.px(y - b[1].as('px')));
});
