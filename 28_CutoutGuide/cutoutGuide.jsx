#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument;d.guides.add(Direction.VERTICAL,UnitValue(d.width.as('px')/2,'px'));d.guides.add(Direction.HORIZONTAL,UnitValue(d.height.as('px')/2,'px'));alert('Center cutout guides added.');}catch(e){alert('Cutout guides: '+e.message);}}());
