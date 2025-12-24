#target photoshop
// ensure this script executes inside Photoshop
app.bringToFront();

function main() {
    // verify a document is open before placing the logo
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // prompt the user to select the logo file to place
        var logoFile = File.openDialog('Select Logo.png file', 'PNG Files:*.png', false);
        if (!logoFile) {
            return;
        }
        // capture the document so we can measure its dimensions
        var doc = app.activeDocument;
        var canvasWidth = doc.width.as('px');
        var canvasHeight = doc.height.as('px');
        // compute the 5% margin from the right and bottom edges
        var margin = canvasWidth * 0.05;
        // open the logo file as a placed smart object
        var idPlc = charIDToTypeID('Plc ');
        var desc = new ActionDescriptor();
        desc.putPath(charIDToTypeID('null'), new File(logoFile));
        desc.putEnumerated(charIDToTypeID('FTcs'), charIDToTypeID('QCSt'), charIDToTypeID('Qcsa'));
        var idOfst = charIDToTypeID('Ofst');
        var descOffset = new ActionDescriptor();
        descOffset.putUnitDouble(charIDToTypeID('Hrzn'), charIDToTypeID('#Pxl'), 0);
        descOffset.putUnitDouble(charIDToTypeID('Vrtc'), charIDToTypeID('#Pxl'), 0);
        desc.putObject(idOfst, idOfst, descOffset);
        executeAction(idPlc, desc, DialogModes.NO);
        // capture the placed layer to position it
        var logoLayer = doc.activeLayer;
        // get the current bounds of the placed logo
        var bounds = logoLayer.bounds;
        var logoWidth = bounds[2].as('px') - bounds[0].as('px');
        var logoHeight = bounds[3].as('px') - bounds[1].as('px');
        // compute the target position for bottom-right corner with margin
        var targetX = canvasWidth - logoWidth - margin;
        var targetY = canvasHeight - logoHeight - margin;
        // calculate how much to translate from the current position
        var currentX = bounds[0].as('px');
        var currentY = bounds[1].as('px');
        var deltaX = targetX - currentX;
        var deltaY = targetY - currentY;
        // move the logo to the bottom-right corner
        logoLayer.translate(deltaX, deltaY);
        // name the layer for clarity
        logoLayer.name = 'Logo';
        // notify the user that the logo was placed successfully
        alert('Logo placed at bottom-right corner with 5% margin.');
    } catch (error) {
        // report any errors encountered during placement
        alert('Error: ' + error.message);
    }
}

// start the logo placement process
main();
