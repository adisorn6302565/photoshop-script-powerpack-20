#target photoshop
#include "../lib/common.jsxinc"
// Export PNG
// Exports a transparent PNG next to the PSD.

app.bringToFront();

PP.run('Export PNG', function () {
    var doc = PP.requireDoc();
    var folder = PP.outputFolder(doc);
    if (!folder) PP.cancel();
    var file = PP.uniqueFile(folder, PP.safeName(PP.baseName(doc)), 'png');
    PP.withCopy(doc, function (c) {
        if (c.bitsPerChannel === BitsPerChannelType.THIRTYTWO) c.bitsPerChannel = BitsPerChannelType.SIXTEEN;
        c.saveAs(file, PP.pngOptions(), true, Extension.LOWERCASE);
    });
    alert('Saved:\n' + file.fsName, 'KANAO PowerPack');
}, { history: false });
