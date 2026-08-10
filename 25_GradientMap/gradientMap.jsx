#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var l=app.activeDocument.artLayers.add();l.name='Gradient Map - Manual';l.kind=LayerKind.NORMAL;l.blendMode=BlendMode.SOFTLIGHT;l.opacity=35;alert('Gradient Map placeholder layer created. Use the Adjustments panel to add a Gradient Map adjustment above it.');}catch(e){alert('Gradient map: '+e.message);}}());
