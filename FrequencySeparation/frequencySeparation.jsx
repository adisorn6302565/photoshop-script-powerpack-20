#target photoshop
// ensure this script runs inside Photoshop
app.bringToFront();

function main() {
    // verify a document exists before proceeding
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the currently active document
        var doc = app.activeDocument;
        // capture the layer to duplicate (usually Background or merged content)
        var baseLayer = doc.activeLayer;
        // create a group to hold the new frequency separation layers
        var freqGroup = doc.layerSets.add();
        freqGroup.name = 'Frequency Separation';
        // duplicate the current layer for the low frequency pass
        var lowLayer = baseLayer.duplicate();
        lowLayer.name = 'Low Frequency';
        lowLayer.move(freqGroup, ElementPlacement.INSIDE);
        // duplicate the layer again for textures
        var highLayer = baseLayer.duplicate();
        highLayer.name = 'High Frequency';
        highLayer.move(freqGroup, ElementPlacement.INSIDE);
        // apply Gaussian blur to smooth color variations
        lowLayer.applyGaussianBlur(8);
        // apply a high pass filter to capture texture detail
        highLayer.applyHighPass(2);
        // set the high frequency layer to linear light for proper blending
        highLayer.blendMode = BlendMode.LINEARLIGHT;
        // lock the transparency of the layer to preserve edges
        highLayer.transparentPixelsLocked = true;
        // inform the user that frequency separation layers were created
        alert('Frequency separation layers created.');
    } catch (error) {
        // report any issues encountered during the process
        alert('Error: ' + error.message);
    }
}

// start the frequency separation routine
main();
