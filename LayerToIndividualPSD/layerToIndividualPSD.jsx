#target photoshop
// ensure the script runs inside Photoshop
app.bringToFront();

function main() {
    // ensure we have at least one document open
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the currently active document
        var doc = app.activeDocument;
        // require the document to be saved so a path exists for export
        if (!hasSavedPath(doc)) {
            alert('Please save the document before running the layer export.');
            return;
        }
        // choose the document folder as the destination
        var outputFolder = Folder(doc.path);
        // gather every layer from the hierarchy
        var layers = [];
        collectLayers(doc, layers);
        // iterate through each layer to export separately
        for (var i = 0; i < layers.length; i++) {
            var layer = layers[i];
            // duplicate the document copy for isolation
            var tempDoc = doc.duplicate();
            // show only the targeted layer inside the duplicate
            keepLayerById(tempDoc, layer.id);
            // sanitize the layer name for safe filenames
            var fileName = sanitizeName(layer.name || 'Layer_' + (i + 1));
            // compose the full path for the PSD file
            var saveFile = new File(outputFolder + '/' + fileName + '.psd');
            // prepare PSD save options that keep layers and profiles
            var saveOptions = new PhotoshopSaveOptions();
            saveOptions.layers = true;
            saveOptions.embedColorProfile = true;
            saveOptions.alphaChannels = true;
            // save the isolated layer to disk
            tempDoc.saveAs(saveFile, saveOptions, true);
            // close the temporary document without saving
            tempDoc.close(SaveOptions.DONOTSAVECHANGES);
        }
        // inform the user when the task finishes
        alert('Layer export complete.');
    } catch (error) {
        // display any unexpected errors encountered
        alert('Error: ' + error.message);
    }
}

function collectLayers(container, list) {
    // iterate through the container's layer array
    for (var i = 0; i < container.layers.length; i++) {
        var layer = container.layers[i];
        // if a layer is a group, process its children recursively
        if (layer.typename === 'LayerSet') {
            collectLayers(layer, list);
        } else {
            // add actual drawable layers to the queue
            list.push(layer);
        }
    }
}

function keepLayerById(docCopy, layerId) {
    // Recursive function to traverse layer tree and manage visibility
    function traverse(container) {
        var containsTarget = false;
        for (var i = 0; i < container.layers.length; i++) {
            var layer = container.layers[i];
            var isTarget = (layer.id === layerId);
            var childContainsTarget = false;

            // If it's a group, check inside recursively
            if (layer.typename === 'LayerSet') {
                childContainsTarget = traverse(layer);
            }

            // Show layer if it is the target or contains the target (so parents stay visible)
            if (isTarget || childContainsTarget) {
                layer.visible = true;
                containsTarget = true;
            } else {
                layer.visible = false;
            }
        }
        return containsTarget;
    }

    traverse(docCopy);
}

function sanitizeName(value) {
    // replace filesystem-critical characters with underscores
    return value.replace(/[\\:\/\*\?"<>\|]/g, '_');
}

// start execution
main();
function hasSavedPath(doc) {
    // doc.saved only means "no unsaved changes"; doc.path throws for never-saved documents
    try { return !!doc.path; } catch (e) { return false; }
}
