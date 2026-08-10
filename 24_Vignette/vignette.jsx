#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,l=d.artLayers.add();l.name='Vignette';var c=new SolidColor();c.rgb.red=0;c.rgb.green=0;c.rgb.blue=0;d.selection.selectAll();d.selection.fill(c);d.selection.deselect();l.blendMode=BlendMode.MULTIPLY;l.opacity=18;alert('Vignette base layer created. Add a layer mask and feather the center for a classic vignette.');}catch(e){alert('Vignette: '+e.message);}}());
