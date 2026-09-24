#target photoshop
#include "../lib/common.jsxinc"
// Remove Empty Groups
// Deletes groups that contain no layers (recursively, deepest first).

app.bringToFront();

PP.run('Remove Empty Groups', function () {
    var doc = PP.requireDoc();
    var removed = 0;
    function walk(container) {
        for (var i = container.layerSets.length - 1; i >= 0; i--) {
            var g = container.layerSets[i];
            walk(g);
            if (g.layers.length === 0) { g.remove(); removed++; }
        }
    }
    walk(doc);
    alert('Removed ' + removed + ' empty group(s).', 'KANAO PowerPack');
});
