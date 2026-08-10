#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var c=app.activeDocument.duplicate();c.flatten();c.activeLayer.name='Flattened Copy';alert('Created flattened copy: '+c.name); }catch(e){alert('Flatten copy: '+e.message);}}());
