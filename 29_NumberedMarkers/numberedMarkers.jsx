#target photoshop
#include "../lib/common.jsxinc"
// Numbered Markers
// Creates N numbered text markers in a "Markers" group, in rows that wrap at the canvas edge.

app.bringToFront();

PP.run('Numbered Markers', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Numbered Markers', [
        { key: 'n', label: 'How many (1-99)', value: 5, chars: 4 },
        { key: 'size', label: 'Font size (px)', value: 48, chars: 4 }
    ]);
    if (!r) PP.cancel();
    var n = Math.round(PP.num(r.n, 'Count', 1, 99)), sizePx = PP.num(r.size, 'Font size', 6, 1000);
    var step = sizePx * 1.6, W = doc.width.as('px'), perRow = Math.max(1, Math.floor((W - step) / step));
    doc.activeLayer = doc.layers[0];
    var group = doc.layerSets.add();
    group.name = 'Markers';
    for (var i = 1; i <= n; i++) {
        var l = group.artLayers.add();
        l.kind = LayerKind.TEXT;
        l.name = 'Marker ' + i;
        l.textItem.contents = String(i);
        l.textItem.size = new UnitValue(sizePx * 72 / doc.resolution, 'pt');
        l.textItem.color = PP.rgb(255, 0, 60);
        var col = (i - 1) % perRow, row = Math.floor((i - 1) / perRow);
        l.textItem.position = [PP.px(step / 2 + col * step), PP.px(sizePx + step / 2 + row * step)];
    }
});
