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
        // ask the user for the folder containing images
        var folder = Folder.selectDialog('Select folder of images for the contact sheet');
        if (!folder) {
            return;
        }
        // collect supported files
        var files = folder.getFiles(function (file) {
            return file instanceof File && /\.(psd|png|jpg|jpeg|tif|tiff)$/i.test(file.name);
        });
        if (files.length === 0) {
            alert('No compatible image files were found in the selected folder.');
            return;
        }
        // prepare document size for A4 at 300 ppi
        var resolution = 300;
        var pageWidth = UnitValue(210, 'mm');
        var pageHeight = UnitValue(297, 'mm');
        var sheet = app.documents.add(pageWidth, pageHeight, resolution, 'Contact Sheet', NewDocumentMode.RGB, DocumentFill.WHITE);
        // define layout parameters
        var margin = 20;
        var columns = 3;
        var rows = Math.ceil(files.length / columns);
        var availableWidth = sheet.width.as('px') - margin * (columns + 1);
        var availableHeight = sheet.height.as('px') - margin * (rows + 1);
        var cellWidth = Math.floor(availableWidth / columns);
        var cellHeight = Math.floor(availableHeight / rows);
        // position images into grid cells
        var count = 0;
        for (var i = 0; i < rows; i++) {
            for (var j = 0; j < columns; j++) {
                if (count >= files.length) {
                    break;
                }
                var file = files[count];
                var imported = open(file);
                imported.selection.selectAll();
                imported.selection.copy(true);
                imported.close(SaveOptions.DONOTSAVECHANGES);
                var pasted = sheet.paste();
                // scale the pasted image to fit within the cell width while maintaining aspect ratio
                var bounds = pasted.bounds;
                var layerWidth = bounds[2].as('px') - bounds[0].as('px');
                var layerHeight = bounds[3].as('px') - bounds[1].as('px');
                var scale = Math.min(cellWidth / layerWidth, (cellHeight - 40) / layerHeight);
                pasted.resize(scale * 100, scale * 100, AnchorPosition.TOPLEFT);
                var offsetX = margin + j * (cellWidth + margin) - bounds[0].as('px');
                var offsetY = margin + i * (cellHeight + margin) - bounds[1].as('px');
                pasted.translate(offsetX, offsetY);
                // add filename label below the image
                var label = sheet.artLayers.add();
                label.kind = LayerKind.TEXT;
                label.textItem.contents = file.name;
                var newBounds = pasted.bounds;
                var newHeight = newBounds[3].as('px') - newBounds[1].as('px');
                // ensure label position is within cell bounds
                var labelY = Math.min(offsetY + newHeight + 20, margin + (i + 1) * (cellHeight + margin) - 15);
                label.textItem.position = [UnitValue(offsetX, 'px'), UnitValue(labelY, 'px')];
                // calculate appropriate font size based on cell width
                var maxFontSize = Math.max(8, Math.min(12, cellWidth / 15));
                label.textItem.size = maxFontSize;
                var textColor = new SolidColor();
                textColor.rgb.red = 0;
                textColor.rgb.green = 0;
                textColor.rgb.blue = 0;
                label.textItem.color = textColor;
                count++;
            }
        }
        // notify the user that the contact sheet is ready
        alert('Contact sheet created with ' + files.length + ' images.');
    } catch (error) {
        // inform the user about any errors
        alert('Error: ' + error.message);
    } finally {
        // close the temporary document if we created it earlier
        if (createdTemp && tempDoc) {
            tempDoc.close(SaveOptions.DONOTSAVECHANGES);
        }
    }
}

// start the contact sheet creation
main();
