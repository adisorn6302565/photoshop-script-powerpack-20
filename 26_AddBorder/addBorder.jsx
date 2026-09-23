#target photoshop
#include "../lib/common.jsxinc"
// Add Border
// Draws a solid N-px border inside the canvas edges on its own layer (color picker).

app.bringToFront();

PP.run('Add Border', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Add Border', [{ key: 'w', label: 'Width (px)', value: 20, chars: 6 }]);
    if (!r) PP.cancel();
    var W = doc.width.as('px'), H = doc.height.as('px');
    var bw = PP.num(r.w, 'Width', 1, Math.floor(Math.min(W, H) / 2) - 1);
    var c = PP.pickColor('FFFFFF');
    if (!c) PP.cancel();
    doc.activeLayer = doc.layers[0];
    var l = doc.artLayers.add();
    l.name = 'Border ' + bw + 'px';
    doc.selection.selectAll();
    doc.selection.select([[bw, bw], [W - bw, bw], [W - bw, H - bw], [bw, H - bw]], SelectionType.DIMINISH);
    doc.selection.fill(c);
    doc.selection.deselect();
});
