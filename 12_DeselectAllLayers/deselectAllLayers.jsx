#target photoshop
#include "../lib/common.jsxinc"
// Deselect Layers
// Deselects all layers in the Layers panel.

app.bringToFront();

PP.run('Deselect Layers', function () {
    PP.requireDoc();
    var ref = new ActionReference();
    ref.putEnumerated(charIDToTypeID('Lyr '), charIDToTypeID('Ordn'), charIDToTypeID('Trgt'));
    var d = new ActionDescriptor();
    d.putReference(charIDToTypeID('null'), ref);
    PP.exec('selectNoLayers', d);
}, { history: false });
