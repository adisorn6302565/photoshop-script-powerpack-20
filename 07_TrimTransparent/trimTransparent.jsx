#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');app.activeDocument.trim(TrimType.TRANSPARENT,true,true,true,true);alert('Transparent edges trimmed.');}catch(e){alert('Trim transparent: '+e.message);}}());
