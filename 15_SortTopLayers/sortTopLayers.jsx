#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,a=[];for(var i=0;i<d.layers.length;i++)a.push(d.layers[i]);a.sort(function(x,y){return x.name.toLowerCase()>y.name.toLowerCase()?1:-1;});for(i=a.length-1;i>=0;i--)a[i].move(d.layers[0],ElementPlacement.PLACEBEFORE);alert('Top-level layers sorted A–Z.');}catch(e){alert('Sort layers: '+e.message);}}());
