#target photoshop
#include "../lib/common.jsxinc"
// Export TIFF
// Exports a layered, LZW-compressed TIFF for print.

app.bringToFront();

PP.run('Export TIFF', function () {
    var doc = PP.requireDoc();
    var folder = PP.outputFolder(doc);
    if (!folder) PP.cancel();
    var file = PP.uniqueFile(folder, PP.safeName(PP.baseName(doc)), 'tif');
    var o = new TiffSaveOptions();
    o.imageCompression = TIFFEncoding.TIFFLZW;
    o.layers = true;
    o.embedColorProfile = true;
    doc.saveAs(file, o, true, Extension.LOWERCASE);
    alert('Saved:\n' + file.fsName, 'KANAO PowerPack');
}, { history: false });
