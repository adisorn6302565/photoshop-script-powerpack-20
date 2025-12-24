#target photoshop
// ensure this script executes inside Photoshop
app.bringToFront();

function main() {
    // require an open document to sample colors
    if (app.documents.length === 0) {
        alert('Please open a document before running this script.');
        return;
    }
    try {
        // capture the current document and dimensions
        var doc = app.activeDocument;
        var width = doc.width.as('px');
        var height = doc.height.as('px');
        // define sample offsets in the image
        var samplePoints = [
            [width * 0.1, height * 0.1],
            [width * 0.9, height * 0.1],
            [width * 0.5, height * 0.5],
            [width * 0.1, height * 0.9],
            [width * 0.9, height * 0.9]
        ];
        // store the sampled colors
        var colors = [];
        // remove any existing color samplers to avoid interference
        doc.colorSamplers.removeAll();
        for (var i = 0; i < samplePoints.length; i++) {
            var point = samplePoints[i];
            var sampler = doc.colorSamplers.add([UnitValue(point[0], 'px'), UnitValue(point[1], 'px')]);
            colors.push(sampler.color);
            doc.colorSamplers.removeAll();
        }
        // determine diameter and spacing for the swatches
        var diameter = Math.min(width, height) * 0.06;
        var padding = diameter * 0.25;
        // create a folder layer to group the swatches
        var swatchGroup = doc.layerSets.add();
        swatchGroup.name = 'Color Palette Swatches';
        // start placing swatches from the top-right corner
        for (var j = 0; j < colors.length; j++) {
            var swatchColor = colors[j];
            var swatchLayer = doc.artLayers.add();
            swatchLayer.move(swatchGroup, ElementPlacement.INSIDE);
            // position swatches with padding between them
            var x = width - (j + 1) * (diameter + padding);
            var y = padding;
            // compute the bounds for the circular selection
            var left = x;
            var top = y;
            var right = x + diameter;
            var bottom = y + diameter;
            // create an elliptical selection for the swatch
            var selectionBounds = [[left, top], [right, top], [right, bottom], [left, bottom]];
            doc.selection.select(selectionBounds);
            doc.selection.contract(0);
            doc.selection.smooth(diameter / 2);
            // convert the ColorSampler color into a SolidColor
            var fillColor = new SolidColor();
            fillColor.rgb.red = swatchColor.rgb.red;
            fillColor.rgb.green = swatchColor.rgb.green;
            fillColor.rgb.blue = swatchColor.rgb.blue;
            // fill the circular selection with the sampled color
            doc.selection.fill(fillColor);
            doc.selection.deselect();
            // name the layer for clarity
            swatchLayer.name = 'Swatch ' + (j + 1);
        }
        // notify the user that the palette was added
        alert('Five color swatches created in the top-right corner.');
    } catch (error) {
        // report any errors during sampling or painting
        alert('Error: ' + error.message);
    }
}

// run the palette creation process
main();
