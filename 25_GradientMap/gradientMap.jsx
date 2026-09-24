#target photoshop
#include "../lib/common.jsxinc"
// Gradient Map
// Adds a real Gradient Map adjustment layer (black to white, or two picked colors).

app.bringToFront();

PP.run('Gradient Map', function () {
    var doc = PP.requireDoc();
    var r = PP.form('Gradient Map', [{ key: 'pick', label: 'Pick colors? (y/n)', value: 'n', chars: 3 }]);
    if (!r) PP.cancel();
    var c1 = PP.rgb(0, 0, 0), c2 = PP.rgb(255, 255, 255);
    if (/^y/i.test(r.pick)) {
        c1 = PP.pickColor('1B1F3B'); if (!c1) PP.cancel();
        c2 = PP.pickColor('FFD29D'); if (!c2) PP.cancel();
    }
    function colorStop(c, loc) {
        var col = new ActionDescriptor();
        col.putDouble(charIDToTypeID('Rd  '), c.rgb.red);
        col.putDouble(charIDToTypeID('Grn '), c.rgb.green);
        col.putDouble(charIDToTypeID('Bl  '), c.rgb.blue);
        var s = new ActionDescriptor();
        s.putObject(charIDToTypeID('Clr '), charIDToTypeID('RGBC'), col);
        s.putEnumerated(charIDToTypeID('Type'), charIDToTypeID('Clry'), charIDToTypeID('UsrS'));
        s.putInteger(charIDToTypeID('Lctn'), loc);
        s.putInteger(charIDToTypeID('Mdpn'), 50);
        return s;
    }
    function opacityStop(loc) {
        var t = new ActionDescriptor();
        t.putUnitDouble(charIDToTypeID('Opct'), charIDToTypeID('#Prc'), 100);
        t.putInteger(charIDToTypeID('Lctn'), loc);
        t.putInteger(charIDToTypeID('Mdpn'), 50);
        return t;
    }
    var grad = new ActionDescriptor();
    grad.putString(charIDToTypeID('Nm  '), 'KANAO PowerPack');
    grad.putEnumerated(charIDToTypeID('GrdF'), charIDToTypeID('GrdF'), charIDToTypeID('CstS'));
    grad.putDouble(charIDToTypeID('Intr'), 4096);
    var colors = new ActionList();
    colors.putObject(charIDToTypeID('Clrt'), colorStop(c1, 0));
    colors.putObject(charIDToTypeID('Clrt'), colorStop(c2, 4096));
    var opacities = new ActionList();
    opacities.putObject(charIDToTypeID('TrnS'), opacityStop(0));
    opacities.putObject(charIDToTypeID('TrnS'), opacityStop(4096));
    grad.putList(charIDToTypeID('Clrs'), colors);
    grad.putList(charIDToTypeID('Trns'), opacities);
    var gm = new ActionDescriptor();
    gm.putObject(charIDToTypeID('Grad'), charIDToTypeID('Grdn'), grad);
    var type = new ActionDescriptor();
    type.putObject(charIDToTypeID('Type'), charIDToTypeID('GdMp'), gm);
    var ref = new ActionReference();
    ref.putClass(charIDToTypeID('AdjL'));
    var d = new ActionDescriptor();
    d.putReference(charIDToTypeID('null'), ref);
    d.putObject(charIDToTypeID('Usng'), charIDToTypeID('AdjL'), type);
    PP.exec('make', d);
    doc.activeLayer.name = 'Gradient Map';
    doc.activeLayer.opacity = 60;
});
