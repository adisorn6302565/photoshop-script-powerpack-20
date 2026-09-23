#target photoshop
#include "../lib/common.jsxinc"
// Select All Layers
// Selects every layer in the Layers panel (same as Alt+Ctrl+A).

app.bringToFront();

PP.run('Select All Layers', function () {
    PP.requireDoc();
    var ref = new ActionReference();
    ref.putEnumerated(charIDToTypeID('Lyr '), charIDToTypeID('Ordn'), charIDToTypeID('Trgt'));
    var d = new ActionDescriptor();
    d.putReference(charIDToTypeID('null'), ref);
    PP.exec('selectAllLayers', d);
}, { history: false });
