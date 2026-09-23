#target photoshop
#include "../lib/common.jsxinc"
// Stamp Visible
// Merges all visible layers into a NEW layer on top (Ctrl+Alt+Shift+E); originals are untouched.

app.bringToFront();

PP.run('Stamp Visible', function () {
    var doc = PP.requireDoc();
    doc.activeLayer = doc.layers[0];
    doc.artLayers.add();                         // empty target layer on top
    var d = new ActionDescriptor();
    d.putBoolean(stringIDToTypeID('duplicate'), true);
    PP.exec('mergeVisible', d);                  // "stamp" visible pixels into the new layer
    doc.activeLayer.name = 'Stamp Visible';
});
