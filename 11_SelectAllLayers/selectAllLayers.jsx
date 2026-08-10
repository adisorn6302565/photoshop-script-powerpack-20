#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument;for(var i=0;i<d.layers.length;i++)d.layers[i].selected=true;alert('Selected all top-level layers.');}catch(e){alert('Select layers: '+e.message);}}());
