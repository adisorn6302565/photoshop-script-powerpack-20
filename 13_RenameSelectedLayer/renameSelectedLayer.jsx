#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var w=new Window('dialog','Rename Layer');w.add('statictext',undefined,'New name');var t=w.add('edittext',undefined,app.activeDocument.activeLayer.name);t.characters=30;w.add('button',undefined,'Rename');if(w.show()!=1)return;if(!t.text)throw Error('Name cannot be empty.');app.activeDocument.activeLayer.name=t.text;alert('Layer renamed.');}catch(e){alert('Rename layer: '+e.message);}}());
