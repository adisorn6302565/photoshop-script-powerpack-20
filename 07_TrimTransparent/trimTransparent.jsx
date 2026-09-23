#target photoshop
#include "../lib/common.jsxinc"
// Trim Transparent
// Crops away transparent pixels on all four sides.

app.bringToFront();

PP.run('Trim Transparent', function () {
    var doc = PP.requireDoc();
    doc.trim(TrimType.TRANSPARENT, true, true, true, true);
});
