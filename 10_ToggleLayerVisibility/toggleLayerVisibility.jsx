#target photoshop
#include "../lib/common.jsxinc"
// Toggle Visibility
// Shows/hides the active layer.

app.bringToFront();

PP.run('Toggle Visibility', function () {
    var l = PP.requireDoc().activeLayer;
    l.visible = !l.visible;
});
