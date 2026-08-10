#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var l=app.activeDocument.activeLayer;l.name=l.name+' + Shadow';alert('Layer marked for shadow. Apply Layer Style > Drop Shadow for editable, version-safe settings.');}catch(e){alert('Drop shadow: '+e.message);}}());
