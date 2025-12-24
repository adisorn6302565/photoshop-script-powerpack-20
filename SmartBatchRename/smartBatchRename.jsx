#target photoshop
// target directive ensures this script runs inside Photoshop
app.bringToFront();

function main() {
    // verify that at least one document is available
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // build a dialog to let the user enter a base layer name
        var dialog = new Window('dialog', 'Smart Batch Rename');
        // show a label to describe the input field
        dialog.add('statictext', undefined, 'Layer prefix');
        // create the input field with a default value
        var prefixInput = dialog.add('edittext', undefined, 'Layer_');
        // size the field to hold typical text
        prefixInput.characters = 20;
        // group the buttons together for layout consistency
        var btnGroup = dialog.add('group');
        // add an OK button to confirm
        btnGroup.add('button', undefined, 'OK');
        // add a cancel button to allow exit without action
        btnGroup.add('button', undefined, 'Cancel');
        // show the dialog and abort if the user cancels
        if (dialog.show() !== 1) {
            return;
        }
        // capture the prefix that the user entered
        var prefix = prefixInput.text;
        // guard against empty names
        if (prefix === '') {
            alert('Please enter a base layer name.');
            return;
        }
        // collect all layers in document order
        var layers = [];
        collectLayers(app.activeDocument, layers);
        // rename each layer with zero-padded numbering
        for (var i = 0; i < layers.length; i++) {
            var layer = layers[i];
            layer.name = prefix + padNumber(i + 1);
        }
        // confirm success to the user
        alert('Layer renaming complete.');
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

function collectLayers(container, list) {
    // iterate through each layer in the current container
    for (var i = 0; i < container.layers.length; i++) {
        var layer = container.layers[i];
        // dive into layer sets recursively
        if (layer.typename === 'LayerSet') {
            collectLayers(layer, list);
        } else {
            list.push(layer);
        }
    }
}

function padNumber(value) {
    // pad numbers with a zero when necessary and return as string
    return ('0' + value).slice(-2);
}

// execute the script
main();
