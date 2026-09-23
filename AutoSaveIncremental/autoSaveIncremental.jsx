#target photoshop
// make sure the script executes inside Photoshop
app.bringToFront();

function main() {
    // guard against running without an open document
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // grab the active document to operate on
        var doc = app.activeDocument;
        // ensure the document has been saved at least once
        if (!hasSavedPath(doc)) {
            alert('Please save the document once before using incremental saving.');
            return;
        }
        // capture the folder path of the original document
        var folder = Folder(doc.path);
        // compute the base name without extension
        var baseName = doc.name.replace(/\.[^\.]+$/, '').replace(/_v\d+$/i, '');
        // (strip an existing _vN so saving from name_v3.psd gives name_v4.psd, not name_v3_v1.psd)
        // search for existing versioned files and determine the next number
        var existing = folder.getFiles(baseName + '_v*.psd');
        var highest = 0;
        for (var i = 0; i < existing.length; i++) {
            var match = existing[i].name.match(/_v(\d+)\.psd$/i);
            if (match) {
                highest = Math.max(highest, parseInt(match[1], 10));
            }
        }
        // bump the version count for the next save
        var nextVersion = highest + 1;
        // build the new file name by appending the version
        var targetFile = new File(folder + '/' + baseName + '_v' + nextVersion + '.psd');
        // save the document under the new versioned name
        // asCopy = false so we switch context to the new file
        doc.saveAs(targetFile, new PhotoshopSaveOptions(), false, Extension.LOWERCASE);
        // confirm success to the user
        alert('Document saved as version ' + nextVersion + '.');
    } catch (error) {
        // show any error messages that occur
        alert('Error: ' + error.message);
    }
}

// begin the incremental save
main();
function hasSavedPath(doc) {
    // doc.saved only means "no unsaved changes"; doc.path throws for never-saved documents
    try { return !!doc.path; } catch (e) { return false; }
}
