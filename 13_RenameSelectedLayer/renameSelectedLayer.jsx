#target photoshop
#include "../lib/common.jsxinc"
// Rename Layer
// Renames the active layer, with optional prefix/suffix.

app.bringToFront();

PP.run('Rename Layer', function () {
    var l = PP.requireDoc().activeLayer;
    var r = PP.form('Rename Layer', [
        { key: 'name', label: 'New name', value: l.name, chars: 30 },
        { key: 'prefix', label: 'Prefix', value: '' },
        { key: 'suffix', label: 'Suffix', value: '' }
    ]);
    if (!r) PP.cancel();
    if (!r.name) throw new Error('Name cannot be empty.');
    l.name = r.prefix + r.name + r.suffix;
});
