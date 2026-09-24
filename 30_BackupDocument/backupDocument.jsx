#target photoshop
#include "../lib/common.jsxinc"
// Backup Document
// Saves a timestamped PSD copy into a "_backup" folder next to the file; the open document is unchanged.

app.bringToFront();

PP.run('Backup Document', function () {
    var doc = PP.requireDoc();
    var base = PP.hasPath(doc) ? new Folder(doc.path + '/_backup') : Folder.selectDialog('Choose backup folder');
    if (!base) PP.cancel();
    if (!base.exists) base.create();
    var d = new Date();
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    var stamp = d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
    var file = PP.uniqueFile(base, PP.safeName(PP.baseName(doc)) + '_' + stamp, 'psd');
    var o = new PhotoshopSaveOptions();
    o.layers = true;
    o.embedColorProfile = true;
    o.alphaChannels = true;
    doc.saveAs(file, o, true, Extension.LOWERCASE);
    alert('Backup saved:\n' + file.fsName, 'KANAO PowerPack');
}, { history: false });
