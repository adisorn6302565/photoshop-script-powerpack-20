#target photoshop
// run this script inside Photoshop
app.bringToFront();

function main() {
    // ensure there is an active document before cleanup
    if (app.documents.length === 0) {
        alert('Please open a document before running this cleanup script.');
        return;
    }
    try {
        // capture the document we plan to tidy up
        var doc = app.activeDocument;
        // begin a history state to allow undo if needed
        doc.suspendHistory('Clean Up PSD', 'cleanDocument()');
    } catch (error) {
        // report any errors encountered during cleaning
        alert('Error: ' + error.message);
    }
}

function cleanDocument() {
    // capture the document that is currently active
    var doc = app.activeDocument;
    // recursively remove hidden or empty layers from the root
    removeUnusedLayers(doc);
    // notify the user about the result
    alert('Hidden and empty layers removed.');
}

function removeUnusedLayers(container) {
    // iterate backwards to safely remove layers while traversing
    for (var i = container.layers.length - 1; i >= 0; i--) {
        var layer = container.layers[i];
        // handle layer groups by cleaning their contents first
        if (layer.typename === 'LayerSet') {
            removeUnusedLayers(layer);
            // if the group becomes empty after cleanup remove it too
            if (layer.layers.length === 0) {
                layer.remove();
            }
            continue;
        }
        // remove layers that are not visible
        if (!layer.visible) {
            layer.remove();
            continue;
        }
        // remove layers that do not have drawable bounds
        if (isLayerEmpty(layer)) {
            layer.remove();
        }
    }
}

function isLayerEmpty(layer) {
    // convert bounding box values to pixels
    var bounds = layer.bounds;
    var width = bounds[2].as('px') - bounds[0].as('px');
    var height = bounds[3].as('px') - bounds[1].as('px');
    // consider a layer empty when it has no area
    return width <= 0 || height <= 0;
}

// start the cleanup operation
main();
