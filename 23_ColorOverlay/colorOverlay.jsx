#target photoshop
#include "../lib/common.jsxinc"
// Color Overlay
// Adds an editable Solid Color fill layer with a picked color, blend mode Soft Light.

app.bringToFront();

PP.run('Color Overlay', function () {
    var doc = PP.requireDoc();
    var c = PP.pickColor('FF8800');
    if (!c) PP.cancel();
    var color = new ActionDescriptor();
    color.putDouble(charIDToTypeID('Rd  '), c.rgb.red);
    color.putDouble(charIDToTypeID('Grn '), c.rgb.green);
    color.putDouble(charIDToTypeID('Bl  '), c.rgb.blue);
    var fill = new ActionDescriptor();
    fill.putObject(charIDToTypeID('Clr '), charIDToTypeID('RGBC'), color);
    var layer = new ActionDescriptor();
    layer.putObject(charIDToTypeID('Type'), stringIDToTypeID('solidColorLayer'), fill);
    var ref = new ActionReference();
    ref.putClass(stringIDToTypeID('contentLayer'));
    var d = new ActionDescriptor();
    d.putReference(charIDToTypeID('null'), ref);
    d.putObject(charIDToTypeID('Usng'), stringIDToTypeID('contentLayer'), layer);
    PP.exec('make', d);
    var l = doc.activeLayer;
    l.name = 'Color Overlay';
    l.blendMode = BlendMode.SOFTLIGHT;
    l.opacity = 30;
});
