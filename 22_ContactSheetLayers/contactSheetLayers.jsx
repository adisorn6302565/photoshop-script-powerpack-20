#target photoshop
#include "../lib/common.jsxinc"
// Layer Contact Sheet
// Builds a new document with every visible top-level layer scaled into a labelled grid.

app.bringToFront();

PP.run('Layer Contact Sheet', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Layer Contact Sheet', [
        { key: 'cell', label: 'Cell size (px)', value: 400, chars: 6 },
        { key: 'gap', label: 'Gap (px)', value: 20, chars: 6 }
    ]);
    if (!r) PP.cancel();
    var cell = PP.num(r.cell, 'Cell size', 50, 4000), gap = PP.num(r.gap, 'Gap', 0, 500), label = 30;
    var src = [], i;
    for (i = 0; i < doc.layers.length; i++) if (doc.layers[i].visible) src.push(doc.layers[i]);
    if (!src.length) throw new Error('No visible layers.');
    var cols = Math.ceil(Math.sqrt(src.length)), rows = Math.ceil(src.length / cols);
    var sheet = app.documents.add(cols * (cell + gap) + gap, rows * (cell + gap + label) + gap, 72,
        PP.baseName(doc) + '_contact', NewDocumentMode.RGB, DocumentFill.WHITE);
    for (i = 0; i < src.length; i++) {
        app.activeDocument = doc;
        var l = src[i].duplicate(sheet, ElementPlacement.PLACEATBEGINNING);
        app.activeDocument = sheet;
        if (l.typename === 'LayerSet') l = l.merge();
        var b = l.bounds, w = b[2].as('px') - b[0].as('px'), h = b[3].as('px') - b[1].as('px');
        if (w <= 0 || h <= 0) continue;
        var s = Math.min(cell / w, cell / h) * 100;
        l.resize(s, s, AnchorPosition.MIDDLECENTER);
        b = l.bounds;
        var col = i % cols, row = Math.floor(i / cols);
        var cx = gap + col * (cell + gap) + cell / 2, cy = gap + row * (cell + gap + label) + cell / 2;
        l.translate(PP.px(cx - (b[0].as('px') + b[2].as('px')) / 2), PP.px(cy - (b[1].as('px') + b[3].as('px')) / 2));
        var t = sheet.artLayers.add();
        t.kind = LayerKind.TEXT;
        t.textItem.contents = src[i].name;
        t.textItem.size = new UnitValue(12, 'pt');
        t.textItem.justification = Justification.CENTER;
        t.textItem.position = [PP.px(cx), PP.px(cy + cell / 2 + 20)];
    }
}, { history: false });
