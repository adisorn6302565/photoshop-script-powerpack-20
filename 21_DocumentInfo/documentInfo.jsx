#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument;alert('Name: '+d.name+'\nSize: '+d.width.as('px')+' x '+d.height.as('px')+' px\nResolution: '+d.resolution+' ppi\nLayers: '+d.layers.length+'\nColor: '+d.mode); }catch(e){alert('Document info: '+e.message);}}());
