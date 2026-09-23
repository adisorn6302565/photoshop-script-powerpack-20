#target photoshop
#include "../lib/common.jsxinc"
// New Group from Selection
// Creates a named group. Selected layers are moved into it (like Ctrl+G).

app.bringToFront();

PP.run('New Group from Selection', function () {
    var doc = PP.requireDoc();
    var r = PP.form('New Group', [{ key: 'name', label: 'Group name', value: 'New Group' }]);
    if (!r) PP.cancel();
    try {
        // group the currently selected layers
        var ref = new ActionReference();
        ref.putClass(stringIDToTypeID('layerSection'));
        var d = new ActionDescriptor();
        d.putReference(charIDToTypeID('null'), ref);
        var from = new ActionReference();
        from.putEnumerated(charIDToTypeID('Lyr '), charIDToTypeID('Ordn'), charIDToTypeID('Trgt'));
        d.putReference(charIDToTypeID('From'), from);
        PP.exec('make', d);
    } catch (e) {
        doc.layerSets.add();                     // nothing groupable (e.g. only Background)
    }
    doc.activeLayer.name = r.name || 'New Group';
});
