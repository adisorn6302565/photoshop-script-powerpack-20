#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,f=File.saveDialog('Save JPEG','JPEG:*.jpg');if(!f)return;var o=new JPEGSaveOptions();o.quality=10;d.saveAs(f,o,true,Extension.LOWERCASE);alert('JPEG exported.');}catch(e){alert('Export JPEG: '+e.message);}}());
