#target photoshop
#include "../lib/common.jsxinc"
// Export JPEG
// Exports a JPEG (quality 0-12) next to the PSD, converted to 8-bit sRGB on a temporary copy.

app.bringToFront();

PP.run('Export JPEG', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Export JPEG', [{ key: 'q', label: 'Quality (0-12)', value: 10, chars: 4 }]);
    if (!r) PP.cancel();
    var q = Math.round(PP.num(r.q, 'Quality', 0, 12));
    var folder = PP.outputFolder(doc);
    if (!folder) PP.cancel();
    var file = PP.uniqueFile(folder, PP.safeName(PP.baseName(doc)), 'jpg');
    PP.withCopy(doc, function (c) {
        c.flatten();
        if (c.bitsPerChannel !== BitsPerChannelType.EIGHT) c.bitsPerChannel = BitsPerChannelType.EIGHT;
        if (c.mode !== DocumentMode.RGB) c.changeMode(ChangeMode.RGB);
        c.convertProfile('sRGB IEC61966-2.1', Intent.RELATIVECOLORIMETRIC, true, true);
        c.saveAs(file, PP.jpgOptions(q), true, Extension.LOWERCASE);
    });
    alert('Saved:\n' + file.fsName, 'KANAO PowerPack');
}, { history: false });
