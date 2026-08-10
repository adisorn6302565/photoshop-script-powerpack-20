#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument;for(var i=0;i<d.layers.length;i++)d.layers[i].selected=false;alert('Deselected top-level layers.');}catch(e){alert('Deselect layers: '+e.message);}}());
