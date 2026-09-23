#target photoshop
#include "../lib/common.jsxinc"
// Flatten Copy
// Creates a flattened duplicate document; the original stays layered.

app.bringToFront();

PP.run('Flatten Copy', function () {
    var doc = PP.requireDoc();
    var copy = doc.duplicate(PP.baseName(doc) + '_flat', false);
    copy.flatten();
}, { history: false });
