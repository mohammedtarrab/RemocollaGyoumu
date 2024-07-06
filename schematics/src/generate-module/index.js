"use strict";
exports.__esModule = true;
exports.generateModule = void 0;
var core_1 = require("@angular-devkit/core");
var schematics_1 = require("@angular-devkit/schematics");
function generateModule(options) {
    return function (_tree, _context) {
        var _a, _b;
        // Get the path to the text file
        var layoutPath = "/src/path../../app/modules/layout/layout-routing.module.ts";
        var layoutContent = (_a = _tree.read(layoutPath)) === null || _a === void 0 ? void 0 : _a.toString('utf-8');
        var routesPath = "/src/path../../app/core/constants/routes.ts";
        var routesContent = (_b = _tree.read(routesPath)) === null || _b === void 0 ? void 0 : _b.toString('utf-8');
        var newRoutesContent = routesContent === null || routesContent === void 0 ? void 0 : routesContent.replace("filter = 'filter',", "filter = 'filter',".concat(schematics_1.strings.camelize(options.name), " = '").concat(schematics_1.strings.dasherize(options.name), "',\n    "));
        newRoutesContent =
            newRoutesContent.substring(0, newRoutesContent.length - 4) +
                "{\n    name: availableRoutes.".concat(schematics_1.strings.camelize(options.name), ",\n    url: availableRoutes.").concat(schematics_1.strings.camelize(options.name), ",\n    needed_permission: permissions.m1_module,\n    icon: '',\n    children: [\n      {\n        name: availableRoutes.").concat(schematics_1.strings.camelize(options.name), " + '.title',\n        url: '/',\n        icon: '',\n      },\n    ],\n  },\n]\n    ");
        var newLayoutContent = layoutContent === null || layoutContent === void 0 ? void 0 : layoutContent.replace('children: [', "children: [\n        {\n        path: availableRoutes.".concat(schematics_1.strings.camelize(options.name), ",\n        data: {\n          breadcrumb: availableRoutes.").concat(schematics_1.strings.camelize(options.name), ",\n          // needed_permission: permissions.m8_module,\n        },\n        loadChildren: () =>\n          import('../").concat(schematics_1.strings.dasherize(options.name), "/").concat(schematics_1.strings.dasherize(options.name), ".module').then(m => m.").concat(schematics_1.strings.classify(options.name), "Module),\n      },"));
        _tree.overwrite(routesPath, newRoutesContent);
        _tree.overwrite(layoutPath, newLayoutContent);
        var templateSource = (0, schematics_1.apply)((0, schematics_1.url)('./files'), [
            (0, schematics_1.applyTemplates)({
                classify: schematics_1.strings.classify,
                dasherize: schematics_1.strings.dasherize,
                camelize: schematics_1.strings.camelize,
                name: options.name
            }),
            (0, schematics_1.move)((0, core_1.normalize)("/src/path../../".concat(options.path, "/").concat(schematics_1.strings.dasherize(options.name)))),
        ]);
        return (0, schematics_1.chain)([(0, schematics_1.mergeWith)(templateSource)]);
    };
}
exports.generateModule = generateModule;
