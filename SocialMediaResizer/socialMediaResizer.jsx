#target photoshop
// make sure this script runs inside Photoshop
app.bringToFront();

function main() {
    // require an open document to resize
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the currently active document
        var doc = app.activeDocument;
        // document must be saved to determine the export folder
        if (!doc.saved) {
            alert('Please save the document before exporting resized versions.');
            return;
        }
        // determine the folder where the document resides
        var outputFolder = Folder(doc.path);
        // compute the base file name without extension
        var baseName = doc.name.replace(/\.[^\.]+$/, '');
        // define the sizes we want to produce
        var targets = [
            { label: 'Post', width: 1080, height: 1080 },
            { label: 'Story', width: 1080, height: 1920 },
            { label: 'Facebook', width: 1200, height: 630 }
        ];
        // iterate through each target size to render a copy
        for (var i = 0; i < targets.length; i++) {
            var target = targets[i];
            // duplicate the document so we can resize non-destructively
            var duplicate = doc.duplicate();
            // resize the duplicate to the target dimensions
            duplicate.resizeImage(UnitValue(target.width, 'px'), UnitValue(target.height, 'px'), duplicate.resolution, ResampleMethod.BICUBIC);
            // build the output file name with the size label
            var fileName = baseName + '_' + target.label + '_' + target.width + 'x' + target.height + '.png';
            // open the PNG save options
            var pngOptions = new PNGSaveOptions();
            pngOptions.compression = 9;
            pngOptions.interlaced = false;
            // construct the File object for saving
            var saveFile = new File(outputFolder + '/' + fileName);
            // save the resized document as PNG
            duplicate.saveAs(saveFile, pngOptions, true, Extension.LOWERCASE);
            // close the duplicate without saving further changes
            duplicate.close(SaveOptions.DONOTSAVECHANGES);
        }
        // let the user know the exports are complete
        alert('Social media sizes exported.');
    } catch (error) {
        // display any errors encountered during the process
        alert('Error: ' + error.message);
    }
}

// start the resizing routine
main();
