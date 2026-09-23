#target photoshop
// ensure the script runs within Photoshop
app.bringToFront();

function main() {
    // confirm that there is an open document to work on
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the active document for export
        var doc = app.activeDocument;
        // determine where to save exports; require saved doc for path
        if (!hasSavedPath(doc)) {
            alert('Please save the document so exports can be written next to it.');
            return;
        }
        // record the base file name without extension
        var baseName = doc.name.replace(/\.[^\.]+$/, '');
        // determine the folder containing the document
        var outputFolder = Folder(doc.path);
        // preset scale multipliers for export
        var scales = [1, 0.5, 0.25];
        // convert base dimensions to pixels for resizing
        var baseWidth = doc.width.as('px');
        var baseHeight = doc.height.as('px');
        // loop through each target size
        for (var i = 0; i < scales.length; i++) {
            var scale = scales[i];
            // duplicate the document so the original size stays intact
            var docCopy = doc.duplicate();
            // compute the new width and height in pixels
            var targetWidth = Math.max(1, Math.round(baseWidth * scale));
            var targetHeight = Math.max(1, Math.round(baseHeight * scale));
            // resize the duplicate document to the target dimensions
            docCopy.resizeImage(UnitValue(targetWidth, 'px'), UnitValue(targetHeight, 'px'), doc.resolution, ResampleMethod.BICUBIC);
            // build the destination PNG file name based on the scale percentage
            var fileName = baseName + '_' + Math.round(scale * 100) + 'pct.png';
            // create the destination file reference
            var targetFile = new File(outputFolder + '/' + fileName);
            // configure PNG save options for optimized output
            var pngOptions = new PNGSaveOptions();
            pngOptions.compression = 9;
            pngOptions.interlaced = false;
            // save the resized document as PNG
            docCopy.saveAs(targetFile, pngOptions, true, Extension.LOWERCASE);
            // close the duplicate without saving changes
            docCopy.close(SaveOptions.DONOTSAVECHANGES);
        }
        // inform the user that the exports are finished
        alert('PNG exports completed at 100%, 50%, and 25%.');
    } catch (error) {
        // report any error encountered during the process
        alert('Error: ' + error.message);
    }
}

// start the export routine
main();

function hasSavedPath(doc) {
    // doc.saved only means "no unsaved changes"; doc.path throws for never-saved documents
    try { return !!doc.path; } catch (e) { return false; }
}
