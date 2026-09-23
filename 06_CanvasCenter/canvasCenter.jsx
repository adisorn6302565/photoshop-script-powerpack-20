#target photoshop
#include "../lib/common.jsxinc"
// Center Layer on Canvas
// Moves the active layer so its bounds are centered on the canvas.

app.bringToFront();

PP.run('Center Layer on Canvas', function () {
    var doc = PP.requireDoc();
    var l = doc.activeLayer;
    if (l.isBackgroundLayer) throw new Error('The Background layer cannot be moved.');
    var b = l.bounds;
    var left = b[0].as('px'), top = b[1].as('px'), right = b[2].as('px'), bottom = b[3].as('px');
    if (right - left === 0) throw new Error('The active layer is empty.');
    var dx = (doc.width.as('px') - (right - left)) / 2 - left;
    var dy = (doc.height.as('px') - (bottom - top)) / 2 - top;
    l.translate(PP.px(dx), PP.px(dy));
});
