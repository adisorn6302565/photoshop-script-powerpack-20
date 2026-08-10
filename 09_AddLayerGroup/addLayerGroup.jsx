#target photoshop
app.bringToFront();
(function(){try{if(!app.documents.length)throw Error('Open a document first.');var d=app.activeDocument,w=new Window('dialog','New Group');w.add('statictext',undefined,'Group name');var t=w.add('edittext',undefined,'New Group');w.add('button',undefined,'Create');if(w.show()!=1)return;var g=d.layerSets.add();g.name=t.text||'New Group';alert('Group created: '+g.name);}catch(e){alert('Add group: '+e.message);}}());
