#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var n=0;function walk(c){for(var i=c.layers.length-1;i>=0;i--){var l=c.layers[i];if(l.typename==='LayerSet'){walk(l);if(l.layers.length===0){l.remove();n++;}}}}walk(app.activeDocument);alert('Removed '+n+' empty groups.');}catch(e){alert('Remove empty groups: '+e.message);}}());
