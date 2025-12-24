#target photoshop
// ensure this script executes inside Photoshop
app.bringToFront();

function main() {
    // create a temporary document if none are open to satisfy the document check
    var tempDoc = null;
    var createdTemp = false;
    if (app.documents.length === 0) {
        tempDoc = app.documents.add(1, 1, 72, 'Temp Document');
        createdTemp = true;
    }
    try {
        // ask the user to select a folder containing the source images
        var folder = Folder.selectDialog('Select folder with images for the sprite sheet');
        if (!folder) {
            return;
        }
        // collect supported image files
        var files = folder.getFiles(function(file) {
            return file instanceof File && /\.(psd|png|jpg|jpeg|tif|tiff)$/i.test(file.name);
        });
        // exit when no files are found
        if (files.length === 0) {
            alert('No compatible image files were found in the selected folder.');
            return;
        }
        // gather pixel dimensions to know how large the sprite width will be
        var totalWidth = 0;
        var maxHeight = 0;
        var resolution = 72;
        // precache dimensions by opening each file quickly
        for (var i = 0; i < files.length; i++) {
            var sample = open(files[i]);
            var w = sample.width.as('px');
            var h = sample.height.as('px');
            totalWidth += w;
            maxHeight = Math.max(maxHeight, h);
            resolution = sample.resolution;
            sample.close(SaveOptions.DONOTSAVECHANGES);
        }
        // create the sprite sheet document with the aggregated width
        var spriteDoc = app.documents.add(UnitValue(totalWidth, 'px'), UnitValue(maxHeight, 'px'), resolution, 'Sprite Sheet', NewDocumentMode.RGB, DocumentFill.TRANSPARENT);
        var currentX = 0;
        // paste each image sequentially into the sprite sheet
        for (var j = 0; j < files.length; j++) {
            var src = open(files[j]);
            src.selection.selectAll();
            src.selection.copy(true);
            src.close(SaveOptions.DONOTSAVECHANGES);
            var pasted = spriteDoc.paste();

            // Calculate delta to move the pasted layer to (currentX, 0)
            // pasted.bounds returns [left, top, right, bottom]
            var bounds = pasted.bounds;
            var deltaX = currentX - bounds[0].as('px');
            var deltaY = 0 - bounds[1].as('px');

            pasted.translate(deltaX, deltaY);
            currentX += bounds[2].as('px') - bounds[0].as('px');
        }
        // message for the user after creation
        alert('Sprite sheet created with ' + files.length + ' frames.');
    } catch (error) {
        // report unexpected errors
        alert('Error: ' + error.message);
    } finally {
        // close the temporary document if we created one earlier
        if (createdTemp && tempDoc) {
            tempDoc.close(SaveOptions.DONOTSAVECHANGES);
        }
    }
}

// run the sprite sheet builder
main();