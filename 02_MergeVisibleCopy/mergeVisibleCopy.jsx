#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument;d.activeLayer=d.layers[0];var l=d.mergeVisible();l.name='Merged Visible Copy';alert('Merged visible layers into a new document layer.');}catch(e){alert('Merge visible: '+e.message);}}());
