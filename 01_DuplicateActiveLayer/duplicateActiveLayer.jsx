#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var l=app.activeDocument.activeLayer;l.duplicate();alert('Duplicated: '+l.name);}catch(e){alert('Duplicate layer: '+e.message);}}());
