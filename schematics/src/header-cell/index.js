"use strict";
exports.__esModule = true;
exports.headerCell = void 0;
var schematics_1 = require("@angular-devkit/schematics");
var path_1 = require("path");
// You don't have to export the function as default. You can also have more than one rule factory
// per file.
function headerCell(_options) {
    return function (_tree, _context) {
        var _a;
        var moduleName = _options.module.split(' ').join('-').toLowerCase();
        var modulePath = "/src/path../../app/modules/".concat(moduleName, "/").concat(moduleName, ".module.ts");
        var moduleContent = (_a = _tree.read(modulePath)) === null || _a === void 0 ? void 0 : _a.toString('utf-8');
        var newModuleContent = moduleContent.replace("import { NgModule } from '@angular/core';", "import { NgModule } from '@angular/core';\nimport { ".concat(schematics_1.strings.classify(_options.name), "HeaderCell } from './shared/cell-renderers/").concat(schematics_1.strings.dasherize(_options.name), "-cell';\n  "));
        newModuleContent = newModuleContent.replace("declarations: [", "declarations: [ ".concat(schematics_1.strings.classify(_options.name), "HeaderCell,"));
        _tree.overwrite(modulePath, newModuleContent);
        var templateSource = (0, schematics_1.apply)((0, schematics_1.url)('./files'), [
            (0, schematics_1.applyTemplates)({
                classify: schematics_1.strings.classify,
                dasherize: schematics_1.strings.dasherize,
                camelize: schematics_1.strings.camelize,
                name: _options.name
            }),
            (0, schematics_1.move)((0, path_1.normalize)("/src/path../../app/modules/".concat(moduleName, "/shared/cell-renderers"))),
        ]);
        return (0, schematics_1.chain)([(0, schematics_1.mergeWith)(templateSource)]);
    };
}
exports.headerCell = headerCell;
