#target photoshop
#include "../lib/common.jsxinc"
// Center & Safe-Area Guides
// Adds center guides plus an optional safe-area margin (percent) on all sides.

app.bringToFront();

PP.run('Center & Safe-Area Guides', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Guides', [{ key: 'm', label: 'Safe margin % (0 = none)', value: 5, chars: 5 }]);
    if (!r) PP.cancel();
    var W = doc.width.as('px'), H = doc.height.as('px'), m = PP.num(r.m, 'Margin', 0, 49) / 100;
    doc.guides.add(Direction.VERTICAL, PP.px(W / 2));
    doc.guides.add(Direction.HORIZONTAL, PP.px(H / 2));
    if (m > 0) {
        doc.guides.add(Direction.VERTICAL, PP.px(W * m));
        doc.guides.add(Direction.VERTICAL, PP.px(W * (1 - m)));
        doc.guides.add(Direction.HORIZONTAL, PP.px(H * m));
        doc.guides.add(Direction.HORIZONTAL, PP.px(H * (1 - m)));
    }
});
