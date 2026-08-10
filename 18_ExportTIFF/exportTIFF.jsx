#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var f=File.saveDialog('Save TIFF','TIFF:*.tif');if(!f)return;var o=new TiffSaveOptions();o.imageCompression=TIFFEncoding.TIFFLZW;app.activeDocument.saveAs(f,o,true,Extension.LOWERCASE);alert('TIFF exported with LZW compression.');}catch(e){alert('Export TIFF: '+e.message);}}());
