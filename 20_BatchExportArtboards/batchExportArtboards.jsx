#target photoshop
#include "../lib/common.jsxinc"
// Export Groups/Artboards
// Exports each top-level group or artboard as a PNG cropped to its content.

app.bringToFront();

PP.run('Export Groups/Artboards', function () {
    var doc = PP.requireDoc();
    if (!doc.layerSets.length) throw new Error('No top-level groups or artboards found.');
    var folder = Folder.selectDialog('Choose output folder');
    if (!folder) PP.cancel();
    var count = 0;
    PP.withCopy(doc, function (c) {
        var n = c.layers.length, i, j;
        for (i = 0; i < n; i++) {
            var g = c.layers[i];
            if (g.typename !== 'LayerSet') continue;
            for (j = 0; j < n; j++) c.layers[j].visible = (j === i);
            var snap = c.activeHistoryState;
            var b = g.bounds;
            if (b[2].as('px') > b[0].as('px')) c.crop(b);
            c.saveAs(PP.uniqueFile(folder, PP.safeName(g.name, 'group_' + i), 'png'), PP.pngOptions(), true, Extension.LOWERCASE);
            c.activeHistoryState = snap;
            count++;
        }
    });
    alert('Exported ' + count + ' group(s) to:\n' + folder.fsName, 'KANAO PowerPack');
}, { history: false });
