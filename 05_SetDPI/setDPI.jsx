#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,w=new Window('dialog','Set DPI');w.add('statictext',undefined,'Resolution (ppi)');var x=w.add('edittext',undefined,'300');x.characters=8;w.add('button',undefined,'OK');if(w.show()!=1)return;var n=parseFloat(x.text);if(!(n>0))throw Error('Enter a positive number.');d.resizeImage(undefined,undefined,UnitValue(n,'ppi'),ResampleMethod.NONE);alert('Resolution set to '+n+' ppi.');}catch(e){alert('Set DPI: '+e.message);}}());
