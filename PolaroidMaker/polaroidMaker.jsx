#target photoshop
// ensure the script runs inside Photoshop
app.bringToFront();

function main() {
    // ensure a document is open before adding a Polaroid frame
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the current document and baseline dimensions
        var doc = app.activeDocument;
        var originalWidth = doc.width.as('px');
        var originalHeight = doc.height.as('px');
        // calculate border sizes based on the canvas width
        var sideBorder = Math.round(originalWidth * 0.12);
        var bottomBorder = Math.round(originalHeight * 0.25);
        var topBorder = sideBorder;
        // compute the new canvas dimensions
        var newWidth = originalWidth + sideBorder * 2;
        var newHeight = originalHeight + topBorder + bottomBorder;
        // set Photoshop background color to white before resizing the canvas
        var white = new SolidColor();
        white.rgb.red = 255;
        white.rgb.green = 255;
        white.rgb.blue = 255;
        app.backgroundColor = white;

        // Resize canvas in steps to handle unequal borders correctly

        // 1. Add side borders (Center anchor)
        doc.resizeCanvas(UnitValue(newWidth, 'px'), UnitValue(originalHeight, 'px'), AnchorPosition.MIDDLECENTER);

        // 2. Add top border (Bottom anchor -> grows Up)
        doc.resizeCanvas(UnitValue(newWidth, 'px'), UnitValue(originalHeight + topBorder, 'px'), AnchorPosition.BOTTOMCENTER);

        // 3. Add bottom border (Top anchor -> grows Down)
        doc.resizeCanvas(UnitValue(newWidth, 'px'), UnitValue(newHeight, 'px'), AnchorPosition.TOPCENTER);

        // compute the location of the original image within the new canvas
        var imageOffsetX = (newWidth - originalWidth) / 2;
        var imageOffsetY = topBorder;
        // create the drop shadow based on the original image area
        var shadowLayer = doc.artLayers.add();
        shadowLayer.name = 'Polaroid Shadow';
        shadowLayer.blendMode = BlendMode.MULTIPLY;
        shadowLayer.opacity = 60;
        doc.selection.select([
            [UnitValue(imageOffsetX, 'px'), UnitValue(imageOffsetY, 'px')],
            [UnitValue(imageOffsetX + originalWidth, 'px'), UnitValue(imageOffsetY, 'px')],
            [UnitValue(imageOffsetX + originalWidth, 'px'), UnitValue(imageOffsetY + originalHeight, 'px')],
            [UnitValue(imageOffsetX, 'px'), UnitValue(imageOffsetY + originalHeight, 'px')]
        ]);
        var black = new SolidColor();
        black.rgb.red = 0;
        black.rgb.green = 0;
        black.rgb.blue = 0;
        doc.selection.fill(black);
        doc.selection.deselect();
        shadowLayer.applyGaussianBlur(sideBorder / 2);
        shadowLayer.translate(sideBorder / 3, sideBorder / 2);
        shadowLayer.move(doc, ElementPlacement.PLACEATEND);
        // notify the user the Polaroid frame and shadow were created
        alert('Polaroid frame and shadow applied.');
    } catch (error) {
        // display any errors encountered while crafting the frame
        alert('Error: ' + error.message);
    }
}

// run the Polaroid styling process
main();