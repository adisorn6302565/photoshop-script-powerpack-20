#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,f=File.saveDialog('Save PNG','PNG:*.png');if(!f)return;var o=new PNGSaveOptions();o.compression=9;d.saveAs(f,o,true,Extension.LOWERCASE);alert('PNG exported with transparency preserved.');}catch(e){alert('Export PNG: '+e.message);}}());
