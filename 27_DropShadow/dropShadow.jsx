#target photoshop
#include "../lib/common.jsxinc"
// Drop Shadow
// Applies an editable Drop Shadow layer style to the active layer.

app.bringToFront();

PP.run('Drop Shadow', function () {
    var doc = PP.requireDoc();
    if (doc.activeLayer.isBackgroundLayer) throw new Error('Select a normal layer (not Background).');
    var r = PP.form('Drop Shadow', [
        { key: 'opacity', label: 'Opacity (%)', value: 50, chars: 5 },
        { key: 'angle', label: 'Angle (deg)', value: 120, chars: 5 },
        { key: 'distance', label: 'Distance (px)', value: 15, chars: 5 },
        { key: 'size', label: 'Size (px)', value: 25, chars: 5 }
    ]);
    if (!r) PP.cancel();
    var PX = charIDToTypeID('#Pxl');
    var black = new ActionDescriptor();
    black.putDouble(charIDToTypeID('Rd  '), 0);
    black.putDouble(charIDToTypeID('Grn '), 0);
    black.putDouble(charIDToTypeID('Bl  '), 0);
    var ds = new ActionDescriptor();
    ds.putBoolean(charIDToTypeID('enab'), true);
    ds.putEnumerated(charIDToTypeID('Md  '), charIDToTypeID('BlnM'), charIDToTypeID('Mltp'));
    ds.putObject(charIDToTypeID('Clr '), charIDToTypeID('RGBC'), black);
    ds.putUnitDouble(charIDToTypeID('Opct'), charIDToTypeID('#Prc'), PP.num(r.opacity, 'Opacity', 0, 100));
    ds.putBoolean(charIDToTypeID('uglg'), false);
    ds.putUnitDouble(charIDToTypeID('lagl'), charIDToTypeID('#Ang'), PP.num(r.angle, 'Angle', -180, 360));
    ds.putUnitDouble(charIDToTypeID('Dstn'), PX, PP.num(r.distance, 'Distance', 0, 30000));
    ds.putUnitDouble(charIDToTypeID('Ckmt'), PX, 0);
    ds.putUnitDouble(charIDToTypeID('blur'), PX, PP.num(r.size, 'Size', 0, 250));
    var fx = new ActionDescriptor();
    fx.putUnitDouble(charIDToTypeID('Scl '), charIDToTypeID('#Prc'), 100);
    fx.putObject(charIDToTypeID('DrSh'), charIDToTypeID('DrSh'), ds);
    var ref = new ActionReference();
    ref.putProperty(charIDToTypeID('Prpr'), charIDToTypeID('Lefx'));
    ref.putEnumerated(charIDToTypeID('Lyr '), charIDToTypeID('Ordn'), charIDToTypeID('Trgt'));
    var d = new ActionDescriptor();
    d.putReference(charIDToTypeID('null'), ref);
    d.putObject(charIDToTypeID('T   '), charIDToTypeID('Lefx'), fx);
    PP.exec('set', d);
});
