"use strict";
exports.__esModule = true;
exports.agGrid = void 0;
var core_1 = require("@angular-devkit/core");
var schematics_1 = require("@angular-devkit/schematics");
function agGrid(options) {
    return function (_tree, _context) {
        var templateSource = (0, schematics_1.apply)((0, schematics_1.url)('./files'), [
            (0, schematics_1.applyTemplates)({
                classify: schematics_1.strings.classify,
                dasherize: schematics_1.strings.dasherize,
                name: options.name
            }),
            (0, schematics_1.move)((0, core_1.normalize)("/src/path../../".concat(options.path, "/").concat(schematics_1.strings.dasherize(options.name)))),
        ]);
        return (0, schematics_1.chain)([(0, schematics_1.mergeWith)(templateSource)]);
    };
}
exports.agGrid = agGrid;
