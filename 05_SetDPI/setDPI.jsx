#target photoshop
#include "../lib/common.jsxinc"
// Set DPI
// Changes resolution metadata WITHOUT resampling (pixel count stays the same).

app.bringToFront();

PP.run('Set DPI', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Set DPI', [{ key: 'ppi', label: 'Resolution (ppi)', value: Math.round(doc.resolution), chars: 8 }]);
    if (!r) PP.cancel();
    var ppi = PP.num(r.ppi, 'Resolution', 1, 10000);
    doc.resizeImage(undefined, undefined, ppi, ResampleMethod.NONE);
});
