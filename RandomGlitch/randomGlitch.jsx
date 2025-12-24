#target photoshop
// ensure this script runs inside the Photoshop host
app.bringToFront();

function main() {
    // ensure a document is open before applying the glitch
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the document we will glitch
        var doc = app.activeDocument;
        // determine the canvas dimensions in pixels
        var canvasWidth = doc.width.as('px');
        var canvasHeight = doc.height.as('px');
        // randomly determine the selection size within a quarter to half of the canvas
        var selWidth = getRandomInt(Math.round(canvasWidth * 0.2), Math.round(canvasWidth * 0.6));
        var selHeight = getRandomInt(Math.round(canvasHeight * 0.2), Math.round(canvasHeight * 0.6));
        // randomly position the selection within the bounds
        var x = getRandomInt(0, canvasWidth - selWidth);
        var y = getRandomInt(0, canvasHeight - selHeight);
        // define the rectangular selection points
        doc.selection.select([
            [x, y],
            [x + selWidth, y],
            [x + selWidth, y + selHeight],
            [x, y + selHeight]
        ]);
        // copy the selection to the clipboard
        doc.selection.copy(true);
        // paste the selection into a new layer
        var glitchLayer = doc.paste();
        // move the pasted selection by a random offset to create a glitch shift
        var offsetX = getRandomInt(-selWidth / 2, selWidth / 2);
        var offsetY = getRandomInt(-selHeight / 2, selHeight / 2);
        glitchLayer.translate(offsetX, offsetY);
        // randomly shift the hue and saturation to simulate interference
        glitchLayer.adjustHueSaturation(getRandomInt(-30, 30), getRandomInt(-40, 40), getRandomInt(-20, 20), false);
        // deselect the marching ants
        doc.selection.deselect();
        // alert the user that the glitch effect is applied
        alert('Random glitch effect applied.');
    } catch (error) {
        // display any errors that occur during the process
        alert('Error: ' + error.message);
    }
}

function getRandomInt(min, max) {
    // ensure integer boundaries for randomness
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// run the random glitch routine
main();
