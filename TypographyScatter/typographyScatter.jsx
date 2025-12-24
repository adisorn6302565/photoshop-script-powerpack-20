#target photoshop
// ensure the script runs inside Photoshop
app.bringToFront();

function main() {
    // ensure a document is open before scattering text
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // build a dialog to collect the scatter word from the user
        var dialog = new Window('dialog', 'Typography Scatter');
        dialog.add('statictext', undefined, 'Word to scatter:');
        var wordInput = dialog.add('edittext', undefined, 'CREATIVE');
        wordInput.characters = 20;
        dialog.add('statictext', undefined, 'Number of instances:');
        var countInput = dialog.add('edittext', undefined, '50');
        countInput.characters = 10;
        var buttonGroup = dialog.add('group');
        buttonGroup.add('button', undefined, 'OK');
        buttonGroup.add('button', undefined, 'Cancel');
        if (dialog.show() !== 1) {
            return;
        }
        // parse the user inputs
        var word = wordInput.text || 'TEXT';
        var count = parseInt(countInput.text, 10) || 50;
        // capture the document and its dimensions
        var doc = app.activeDocument;
        var canvasWidth = doc.width.as('px');
        var canvasHeight = doc.height.as('px');
        // create a group to contain all scattered text layers
        var scatterGroup = doc.layerSets.add();
        scatterGroup.name = 'Typography Scatter';
        // generate the requested number of text layers
        for (var i = 0; i < count; i++) {
            // create a new text layer
            var textLayer = doc.artLayers.add();
            textLayer.kind = LayerKind.TEXT;
            textLayer.move(scatterGroup, ElementPlacement.INSIDE);
            // set the text content to the chosen word
            textLayer.textItem.contents = word;
            // randomize the font size between 20 and 120 points
            var fontSize = getRandomInt(20, 120);
            textLayer.textItem.size = fontSize;
            // randomize the position within the canvas
            var x = getRandomInt(0, canvasWidth);
            var y = getRandomInt(fontSize, canvasHeight);
            textLayer.textItem.position = [UnitValue(x, 'px'), UnitValue(y, 'px')];
            // randomize the rotation angle between -45 and 45 degrees
            var angle = getRandomInt(-45, 45);
            textLayer.rotate(angle, AnchorPosition.MIDDLECENTER);
            // randomize the opacity for visual variety
            textLayer.opacity = getRandomInt(40, 100);
            // optionally randomize the color
            var randomColor = new SolidColor();
            randomColor.rgb.red = getRandomInt(0, 255);
            randomColor.rgb.green = getRandomInt(0, 255);
            randomColor.rgb.blue = getRandomInt(0, 255);
            textLayer.textItem.color = randomColor;
        }
        // notify the user that scatter generation is complete
        alert('Typography scatter created with ' + count + ' instances.');
    } catch (error) {
        // report any errors encountered during scatter creation
        alert('Error: ' + error.message);
    }
}

function getRandomInt(min, max) {
    // generate a random integer within the specified range
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// run the typography scatter routine
main();
