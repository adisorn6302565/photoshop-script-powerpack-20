#target photoshop
#include "../lib/common.jsxinc"
// Convert to sRGB
// Converts the document to sRGB IEC61966-2.1 (Relative Colorimetric, BPC, dither). Use before web export.

app.bringToFront();

PP.run('Convert to sRGB', function () {
    var doc = PP.requireDoc();
    if (doc.mode !== DocumentMode.RGB) doc.changeMode(ChangeMode.RGB);
    doc.convertProfile('sRGB IEC61966-2.1', Intent.RELATIVECOLORIMETRIC, true, true);
});
