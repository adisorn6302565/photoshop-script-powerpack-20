#target photoshop
#include "../lib/common.jsxinc"
// Duplicate Active Layer
// Duplicates the active layer (or group) and selects the copy.

app.bringToFront();

PP.run('Duplicate Active Layer', function () {
    var doc = PP.requireDoc();
    var src = doc.activeLayer;
    var copy = src.duplicate(src, ElementPlacement.PLACEBEFORE);
    copy.name = src.name + ' copy';
    doc.activeLayer = copy;
});
