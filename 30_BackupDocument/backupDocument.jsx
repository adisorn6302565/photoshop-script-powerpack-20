#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,f=File.saveDialog('Save backup PSD','Photoshop:*.psd');if(!f)return;d.saveAs(f,new PhotoshopSaveOptions(),true,Extension.LOWERCASE);alert('Backup saved to '+f.fsName);}catch(e){alert('Backup document: '+e.message);}}());
