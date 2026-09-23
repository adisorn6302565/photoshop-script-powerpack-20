#target photoshop
#include "../lib/common.jsxinc"
// Document Info
// Shows pixel size, resolution, print size, mode, bit depth, profile and layer counts.

app.bringToFront();

PP.run('Document Info', function () {
    var doc = PP.requireDoc();
    var all = PP.allLayers(doc), groups = 0, text = 0, hidden = 0, i;
    for (i = 0; i < all.length; i++) {
        if (all[i].typename === 'LayerSet') groups++;
        else if (all[i].kind === LayerKind.TEXT) text++;
        if (!all[i].visible) hidden++;
    }
    var w = doc.width.as('px'), h = doc.height.as('px'), res = doc.resolution;
    var profile = '(none)';
    try { profile = doc.colorProfileName; } catch (e) {}
    alert([
        'Name:        ' + doc.name,
        'Path:        ' + (PP.hasPath(doc) ? doc.fullName.fsName : '(unsaved)'),
        'Pixels:      ' + w + ' x ' + h + ' px  (' + (w * h / 1e6).toFixed(1) + ' MP)',
        'Resolution:  ' + res + ' ppi',
        'Print size:  ' + (w / res * 2.54).toFixed(2) + ' x ' + (h / res * 2.54).toFixed(2) + ' cm',
        'Mode:        ' + String(doc.mode).replace('DocumentMode.', ''),
        'Bit depth:   ' + String(doc.bitsPerChannel).replace('BitsPerChannelType.', ''),
        'Profile:     ' + profile,
        'Layers:      ' + (all.length - groups) + ' (' + text + ' text), groups: ' + groups + ', hidden: ' + hidden,
        'Guides:      ' + doc.guides.length
    ].join('\n'), 'Document Info');
}, { history: false });
