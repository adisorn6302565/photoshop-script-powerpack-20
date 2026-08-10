#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var l=app.activeDocument.activeLayer;l.visible=!l.visible;alert(l.name+' is now '+(l.visible?'visible':'hidden')+'.');}catch(e){alert('Toggle visibility: '+e.message);}}());
