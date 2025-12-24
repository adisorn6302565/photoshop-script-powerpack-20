#target photoshop
// ensure this script runs inside Photoshop
app.bringToFront();

function main() {
    // Save current dialog mode and suppress dialogs to prevent interruptions
    var originalDialogMode = app.displayDialogs;
    app.displayDialogs = DialogModes.NO;

    var temporaryDoc = null;
    var createdTempDocument = false;

    try {
        // let the user choose the folder containing the images
        var sourceFolder = Folder.selectDialog('Select folder containing images');

        // if the user cancels folder selection, abort
        if (!sourceFolder) {
            app.displayDialogs = originalDialogMode;
            return;
        }

        // gather all raster files from the folder
        var files = sourceFolder.getFiles(function(file) {
            return file instanceof File && /\.(psd|jpg|jpeg|png|tif|tiff)$/i.test(file.name);
        });

        // if there are no files to process, inform the user
        if (files.length === 0) {
            alert('No compatible files were found in the selected folder.');
            app.displayDialogs = originalDialogMode;
            return;
        }

        // create a temporary document if none exist yet to satisfy the open-doc check
        // Created AFTER folder selection to avoid leaving it open on cancel
        if (app.documents.length === 0) {
            temporaryDoc = app.documents.add(1, 1, 72, 'Temporary Placeholder');
            createdTempDocument = true;
        }

        // process each image file in the folder
        for (var i = 0; i < files.length; i++) {
            var file = files[i];
            // open the file so we can apply corrections
            var doc = open(file);
            // run auto tone to balance global levels
            app.runMenuItem(stringIDToTypeID('autoTone'));
            // run auto contrast to improve overall contrast
            app.runMenuItem(stringIDToTypeID('autoContrast'));
            // run auto color to balance the channels
            app.runMenuItem(stringIDToTypeID('autoColor'));
            // save the adjusted document over the original file
            doc.save();
            // close the document to free memory
            doc.close(SaveOptions.DONOTSAVECHANGES);
        }

        // close the temporary document if it was created for the check
        if (createdTempDocument && temporaryDoc) {
            temporaryDoc.close(SaveOptions.DONOTSAVECHANGES);
        }

        // Restore dialogs
        app.displayDialogs = originalDialogMode;
        // let the user know all files were processed
        alert('Auto color correction applied to all files.');

    } catch (error) {
        // Restore dialogs
        app.displayDialogs = originalDialogMode;
        // report any errors that occur during batch processing
        alert('Error: ' + error.message);
        // close the temporary document even when errors happen
        if (createdTempDocument && temporaryDoc) {
            temporaryDoc.close(SaveOptions.DONOTSAVECHANGES);
        }
    }
}

// start the batch correction process
main();