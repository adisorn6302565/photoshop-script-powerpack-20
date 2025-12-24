#target photoshop
// ensure this script runs inside Photoshop
app.bringToFront();

function main() {
    // ensure a document exists before adding guides
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // grab the active document so we can measure dimensions
        var doc = app.activeDocument;
        // build a simple dialog to collect columns and rows from the user
        var dialog = new Window('dialog', 'Grid Layout Maker');
        dialog.add('statictext', undefined, 'Columns:');
        var colInput = dialog.add('edittext', undefined, '4');
        colInput.characters = 5;
        dialog.add('statictext', undefined, 'Rows:');
        var rowInput = dialog.add('edittext', undefined, '4');
        rowInput.characters = 5;
        var buttonGroup = dialog.add('group');
        buttonGroup.add('button', undefined, 'OK');
        buttonGroup.add('button', undefined, 'Cancel');
        if (dialog.show() !== 1) {
            return;
        }
        // parse user input into integers
        var columns = parseInt(colInput.text, 10) || 1;
        var rows = parseInt(rowInput.text, 10) || 1;
        // keep values positive
        columns = Math.max(1, columns);
        rows = Math.max(1, rows);
        // determine the width and height in pixels
        var totalWidth = doc.width.as('px');
        var totalHeight = doc.height.as('px');
        // add vertical guides based on the number of columns
        for (var c = 1; c < columns; c++) {
            var x = totalWidth * (c / columns);
            doc.guides.add(Direction.VERTICAL, UnitValue(x, 'px'));
        }
        // add horizontal guides based on the number of rows
        for (var r = 1; r < rows; r++) {
            var y = totalHeight * (r / rows);
            doc.guides.add(Direction.HORIZONTAL, UnitValue(y, 'px'));
        }
        // confirm to the user that the guides were created
        alert('Grid of ' + columns + 'x' + rows + ' guides created.');
    } catch (error) {
        // report any errors during guide creation
        alert('Error: ' + error.message);
    }
}

// run the layout generator
main();
