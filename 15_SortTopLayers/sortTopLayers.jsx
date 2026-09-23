#target photoshop
#include "../lib/common.jsxinc"
// Sort Layers A-Z
// Sorts top-level layers by name in natural order (Layer 2 before Layer 10). Background stays at the bottom.

app.bringToFront();

PP.run('Sort Layers A-Z', function () {
    var doc = PP.requireDoc();
    var list = [], i;
    for (i = 0; i < doc.layers.length; i++) {
        if (!doc.layers[i].isBackgroundLayer) list.push(doc.layers[i]);
    }
    if (list.length < 2) return;
    function key(s) {                            // zero-pad numbers for natural sort
        return s.toLowerCase().replace(/\d+/g, function (n) { return ('0000000000' + n).slice(-10); });
    }
    list.sort(function (a, b) { var x = key(a.name), y = key(b.name); return x < y ? -1 : x > y ? 1 : 0; });
    // A-Z from top to bottom: move each to the top, last-to-first
    for (i = list.length - 1; i >= 0; i--) list[i].move(doc.layers[0], ElementPlacement.PLACEBEFORE);
});
