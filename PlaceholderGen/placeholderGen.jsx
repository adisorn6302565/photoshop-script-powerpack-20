#target photoshop
// ensure this script runs inside Photoshop
app.bringToFront();

function main() {
    // create a temporary document if none exist yet
    var tempDoc = null;
    var createdTemp = false;
    if (app.documents.length === 0) {
        tempDoc = app.documents.add(1, 1, 72, 'Temp Document');
        createdTemp = true;
    }
    try {
        // build a dialog to collect placeholder dimensions from the user
        var dialog = new Window('dialog', 'Placeholder Generator');
        dialog.add('statictext', undefined, 'Width (px):');
        var widthInput = dialog.add('edittext', undefined, '800');
        widthInput.characters = 10;
        dialog.add('statictext', undefined, 'Height (px):');
        var heightInput = dialog.add('edittext', undefined, '600');
        heightInput.characters = 10;
        var buttonGroup = dialog.add('group');
        buttonGroup.add('button', undefined, 'OK');
        buttonGroup.add('button', undefined, 'Cancel');
        if (dialog.show() !== 1) {
            return;
        }
        // parse user inputs for dimensions
        var width = parseInt(widthInput.text, 10) || 800;
        var height = parseInt(heightInput.text, 10) || 600;
        // ensure minimum size to avoid errors
        width = Math.max(1, width);
        height = Math.max(1, height);
        // create a new document with the specified dimensions
        var doc = app.documents.add(UnitValue(width, 'px'), UnitValue(height, 'px'), 72, 'Placeholder ' + width + 'x' + height, NewDocumentMode.RGB, DocumentFill.TRANSPARENT);
        // create a gray rectangle layer for the placeholder background
        var rectLayer = doc.artLayers.add();
        rectLayer.name = 'Placeholder Background';
        // select the entire canvas area
        doc.selection.select([
            [0, 0],
            [UnitValue(width, 'px'), 0],
            [UnitValue(width, 'px'), UnitValue(height, 'px')],
            [0, UnitValue(height, 'px')]
        ]);
        // fill the selection with medium gray
        var grayColor = new SolidColor();
        grayColor.rgb.red = 200;
        grayColor.rgb.green = 200;
        grayColor.rgb.blue = 200;
        doc.selection.fill(grayColor);
        doc.selection.deselect();
        // create a text layer to display the dimensions
        var textLayer = doc.artLayers.add();
        textLayer.kind = LayerKind.TEXT;
        textLayer.name = 'Dimension Label';
        // set the text content to show width x height
        textLayer.textItem.contents = width + ' x ' + height;
        // choose a font size proportional to the canvas size
        var fontSize = Math.min(width, height) * 0.08;
        textLayer.textItem.size = fontSize;
        // set the text color to dark gray for contrast
        var textColor = new SolidColor();
        textColor.rgb.red = 80;
        textColor.rgb.green = 80;
        textColor.rgb.blue = 80;
        textLayer.textItem.color = textColor;
        // center the text horizontally and vertically
        textLayer.textItem.justification = Justification.CENTER;
        textLayer.textItem.position = [UnitValue(width / 2, 'px'), UnitValue(height / 2 + fontSize / 3, 'px')];
        // notify the user that the placeholder was generated
        alert('Placeholder generated: ' + width + ' x ' + height + ' px.');
    } catch (error) {
        // report any errors during placeholder generation
        alert('Error: ' + error.message);
    } finally {
        // close the temporary document if we created one earlier
        if (createdTemp && tempDoc) {
            tempDoc.close(SaveOptions.DONOTSAVECHANGES);
        }
    }
}

// start the placeholder generation process
main();
