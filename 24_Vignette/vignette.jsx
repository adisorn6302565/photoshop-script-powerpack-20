#target photoshop
#include "../lib/common.jsxinc"
// Vignette
// Creates a real feathered vignette on its own layer (tune it later with opacity).

app.bringToFront();

PP.run('Vignette', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Vignette', [
        { key: 'amount', label: 'Opacity (%)', value: 45, chars: 5 },
        { key: 'feather', label: 'Softness (% of size)', value: 20, chars: 5 }
    ]);
    if (!r) PP.cancel();
    var W = doc.width.as('px'), H = doc.height.as('px');
    var feather = Math.min(250, Math.max(1, Math.min(W, H) * PP.num(r.feather, 'Softness', 1, 50) / 100));
    var inset = feather * 0.6;
    doc.activeLayer = doc.layers[0];
    var l = doc.artLayers.add();
    l.name = 'Vignette';
    // select an ellipse inset from the edges, then invert -> the corners
    var d = new ActionDescriptor(), rect = new ActionDescriptor(), ref = new ActionReference();
    ref.putProperty(charIDToTypeID('Chnl'), charIDToTypeID('fsel'));
    d.putReference(charIDToTypeID('null'), ref);
    rect.putUnitDouble(charIDToTypeID('Top '), charIDToTypeID('#Pxl'), inset);
    rect.putUnitDouble(charIDToTypeID('Left'), charIDToTypeID('#Pxl'), inset);
    rect.putUnitDouble(charIDToTypeID('Btom'), charIDToTypeID('#Pxl'), H - inset);
    rect.putUnitDouble(charIDToTypeID('Rght'), charIDToTypeID('#Pxl'), W - inset);
    d.putObject(charIDToTypeID('T   '), charIDToTypeID('Elps'), rect);
    d.putBoolean(charIDToTypeID('AntA'), true);
    PP.exec('set', d);
    doc.selection.invert();
    doc.selection.feather(feather);
    doc.selection.fill(PP.rgb(0, 0, 0));
    doc.selection.deselect();
    l.blendMode = BlendMode.MULTIPLY;
    l.opacity = PP.num(r.amount, 'Opacity', 1, 100);
});
