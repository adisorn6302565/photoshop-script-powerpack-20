#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,l=d.artLayers.add();l.name='Color Overlay';var c=new SolidColor();c.rgb.red=255;c.rgb.green=0;c.rgb.blue=0;d.selection.selectAll();d.selection.fill(c);d.selection.deselect();l.blendMode=BlendMode.SOFTLIGHT;l.opacity=20;alert('Soft-light color overlay created.');}catch(e){alert('Color overlay: '+e.message);}}());
