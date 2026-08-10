#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,l=d.activeLayer,b=l.bounds,dx=(d.width.as('px')-(b[2].as('px')-b[0].as('px')))/2-b[0].as('px'),dy=(d.height.as('px')-(b[3].as('px')-b[1].as('px')))/2-b[1].as('px');l.translate(UnitValue(dx,'px'),UnitValue(dy,'px'));alert('Active layer centered on canvas.');}catch(e){alert('Center layer: '+e.message);}}());
