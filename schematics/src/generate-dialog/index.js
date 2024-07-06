"use strict";
exports.__esModule = true;
exports.generateDialog = void 0;
var core_1 = require("@angular-devkit/core");
var schematics_1 = require("@angular-devkit/schematics");
function generateDialog(options) {
    return function (_tree, _context) {
        var _a;
        var moduleName = options.module.split(' ').join('-').toLowerCase();
        var modulePath = "/src/path../../app/modules/".concat(moduleName, "/").concat(moduleName, ".module.ts");
        var moduleContent = (_a = _tree.read(modulePath)) === null || _a === void 0 ? void 0 : _a.toString('utf-8');
        var newModuleContent = moduleContent.replace("import { NgModule } from '@angular/core';", "import { NgModule } from '@angular/core';\nimport { ".concat(schematics_1.strings.classify(options.name), "Dialog } from './shared/dialogs/").concat(schematics_1.strings.dasherize(options.name), "/").concat(schematics_1.strings.dasherize(options.name), ".dialog';\n  "));
        newModuleContent = newModuleContent.replace("declarations: [", "declarations: [ ".concat(schematics_1.strings.classify(options.name), "Dialog,"));
        _tree.overwrite(modulePath, newModuleContent);
        var templateSource = (0, schematics_1.apply)((0, schematics_1.url)('./files'), [
            (0, schematics_1.applyTemplates)({
                classify: schematics_1.strings.classify,
                dasherize: schematics_1.strings.dasherize,
                camelize: schematics_1.strings.camelize,
                name: options.name
            }),
            (0, schematics_1.move)((0, core_1.normalize)("/src/path../../app/modules/".concat(moduleName, "/shared/dialogs/").concat(schematics_1.strings.dasherize(options.name)))),
        ]);
        return (0, schematics_1.chain)([(0, schematics_1.mergeWith)(templateSource)]);
    };
}
exports.generateDialog = generateDialog;
