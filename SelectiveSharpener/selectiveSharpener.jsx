#target photoshop
// ensure this script runs inside Photoshop
app.bringToFront();

function main() {
    // verify that a document is open before continuing
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the current document so we can duplicate it
        var doc = app.activeDocument;
        // create a duplicate document to produce the merged content
        var dup = doc.duplicate();
        // flatten the duplicate so all visible layers merge into one layer
        dup.flatten();
        // copy the flattened result to the clipboard
        dup.activeLayer.copy();
        // close the duplicate without saving changes to keep the original intact
        dup.close(SaveOptions.DONOTSAVECHANGES);
        // paste the merged content back into the original document
        var highPassLayer = doc.paste();
        // name the new layer for clarity
        highPassLayer.name = 'Selective Sharpener High Pass';
        // apply a high pass filter to emphasize edge details
        highPassLayer.applyHighPass(2.0);
        // set the blending mode to overlay for sharpening effect
        highPassLayer.blendMode = BlendMode.OVERLAY;
        // inform the user that sharpening is complete
        alert('Selective sharpening layer created.');
    } catch (error) {
        // report any errors that occur during processing
        alert('Error: ' + error.message);
    }
}

// start the selective sharpening process
main();
