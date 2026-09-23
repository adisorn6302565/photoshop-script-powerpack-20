// Syntax-checks every .jsx / .jsxinc file with Node's parser.
// Photoshop preprocessor lines (#target, #include) are commented out first.
// Usage: node tools/check-syntax.js
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..'), failed = 0, checked = 0;

function walk(dir) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
        var p = path.join(dir, e.name);
        if (e.isDirectory()) { if (e.name[0] !== '.' && e.name !== 'node_modules') walk(p); return; }
        if (!/\.jsx(inc)?$/.test(e.name)) return;
        var src = fs.readFileSync(p, 'utf8').replace(/^#/gm, '//#');
        try { new vm.Script(src, { filename: p }); checked++; }
        catch (err) { failed++; console.error('FAIL ' + path.relative(root, p) + ': ' + err.message); }
    });
}

walk(root);
console.log(checked + ' file(s) OK, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
