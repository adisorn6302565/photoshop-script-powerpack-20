#target photoshop
#include "../lib/common.jsxinc"
// Export Layers to PNG
// Exports each visible top-level layer/group as its own PNG, optionally trimmed.

app.bringToFront();

PP.run('Export Layers to PNG', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Export Layers', [{ key: 'trim', label: 'Trim transparent (y/n)', value: 'y', chars: 3 }]);
    if (!r) PP.cancel();
    var trim = /^y/i.test(r.trim);
    var folder = Folder.selectDialog('Choose output folder');
    if (!folder) PP.cancel();
    var count = 0;
    PP.withCopy(doc, function (c) {
        var n = c.layers.length, wasVisible = [], i, j;
        for (i = 0; i < n; i++) wasVisible[i] = c.layers[i].visible;
        for (i = 0; i < n; i++) {
            var layer = c.layers[i];
            if (!wasVisible[i] || layer.isBackgroundLayer) continue;
            for (j = 0; j < n; j++) c.layers[j].visible = (j === i);
            var snap = c.activeHistoryState;
            if (trim) c.trim(TrimType.TRANSPARENT, true, true, true, true);
            c.saveAs(PP.uniqueFile(folder, PP.safeName(layer.name, 'layer_' + i), 'png'), PP.pngOptions(), true, Extension.LOWERCASE);
            c.activeHistoryState = snap;         // undo the trim for the next layer
            count++;
        }
    });
    alert('Exported ' + count + ' layer(s) to:\n' + folder.fsName, 'KANAO PowerPack');
}, { history: false });
