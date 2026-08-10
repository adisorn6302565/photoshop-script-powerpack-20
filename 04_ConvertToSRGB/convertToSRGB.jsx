#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');app.activeDocument.convertProfile('sRGB IEC61966-2.1',Intent.RELATIVECOLORIMETRIC,true,true);alert('Converted active document to sRGB.');}catch(e){alert('Convert profile: '+e.message);}}());
