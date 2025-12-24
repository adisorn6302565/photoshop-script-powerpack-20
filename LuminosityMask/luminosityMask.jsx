#target photoshop
// ensure the script runs inside Photoshop
app.bringToFront();

function main() {
    // require an open document to operate on
    if (app.documents.length === 0) {
        alert('Please open a document before creating luminosity masks.');
        return;
    }
    try {
        // capture the current document and clear any selection
        var doc = app.activeDocument;
        doc.selection.deselect();
        // define the ranges we want to capture
        var ranges = [
            { name: 'Highlights', enum: stringIDToTypeID('highlights') },
            { name: 'Midtones', enum: stringIDToTypeID('midtones') },
            { name: 'Shadows', enum: stringIDToTypeID('shadows') }
        ];
        // loop through the luminosity ranges to save as alpha channels
        for (var i = 0; i < ranges.length; i++) {
            var range = ranges[i];
            // select the desired range using the Color Range command
            selectColorRange(range.enum);
            // create a new channel to store the current selection
            var channel = doc.channels.add();
            channel.name = range.name;
            // store the selection into the new channel
            doc.selection.store(channel);
            // deselect to prepare for the next mask
            doc.selection.deselect();
        }
        // inform the user that channels were created
        alert('Highlights, Midtones, and Shadows channels added.');
    } catch (error) {
        // report any unexpected errors
        alert('Error: ' + error.message);
    }
}

function selectColorRange(rangeEnum) {
    // build the action descriptor to run Color Range with the desired mode
    var idcolorRange = stringIDToTypeID('colorRange');
    var desc = new ActionDescriptor();
    desc.putInteger(stringIDToTypeID('fuzziness'), 200);
    desc.putBoolean(stringIDToTypeID('invert'), false);
    desc.putEnumerated(stringIDToTypeID('range'), stringIDToTypeID('colorRangeType'), rangeEnum);
    executeAction(idcolorRange, desc, DialogModes.NO);
}

// start the luminosity mask creation
main();
