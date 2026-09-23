#target photoshop
// ensure the script executes inside Photoshop
app.bringToFront();

function main() {
    // require an open document to load text into
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // prompt the user to select the source text file
        var textFile = File.openDialog('Select a .txt file containing lines of text');
        if (!textFile) {
            return;
        }
        // ensure the active document is saved so we know where to write new files
        var doc = app.activeDocument;
        if (!hasSavedPath(doc)) {
            alert('Please save the document before running the text loader.');
            return;
        }
        // read all lines from the selected text file
        var lines = [];
        textFile.open('r');
        while (!textFile.eof) {
            var line = textFile.readln();
            if (line !== '') {
                lines.push(line);
            }
        }
        textFile.close();
        // determine the output folder and base name
        var outputFolder = Folder(doc.path);
        var baseName = doc.name.replace(/\.[^\.]+$/, '');
        // verify that Content layer exists before processing
        var contentLayer = findLayerByName(doc, 'Content');
        if (!contentLayer || contentLayer.kind !== LayerKind.TEXT) {
            alert('Layer named "Content" not found in the document.');
            return;
        }
        // process each line from the file
        for (var i = 0; i < lines.length; i++) {
            var text = lines[i];
            // duplicate the document so the original stays untouched
            var copy = doc.duplicate();
            // find the text layer named "Content" inside the copy
            var textLayer = findLayerByName(copy, 'Content');
            // set the text layer contents to the current line
            textLayer.textItem.contents = text;
            // build the versioned file name for this step
            var saveFile = new File(outputFolder + '/' + baseName + '_' + (i + 1) + '.psd');
            var saveOptions = new PhotoshopSaveOptions();
            saveOptions.layers = true;
            // save the document copy with the updated text
            copy.saveAs(saveFile, saveOptions, true);
            // close the copy without further changes
            copy.close(SaveOptions.DONOTSAVECHANGES);
        }
        // notify the user after all lines were processed
        alert('Text layers updated for each line in the text file.');
    } catch (error) {
        // report any errors encountered while processing
        alert('Error: ' + error.message);
    }
}

function findLayerByName(container, name) {
    // search recursively through the layer tree for a matching name
    for (var i = 0; i < container.layers.length; i++) {
        var layer = container.layers[i];
        if (layer.name === name) {
            return layer;
        }
        if (layer.typename === 'LayerSet') {
            var child = findLayerByName(layer, name);
            if (child) {
                return child;
            }
        }
    }
    return null;
}

// begin loading text into copies
main();

function hasSavedPath(doc) {
    // doc.saved only means "no unsaved changes"; doc.path throws for never-saved documents
    try { return !!doc.path; } catch (e) { return false; }
}
