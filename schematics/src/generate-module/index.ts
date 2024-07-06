import { normalize } from '@angular-devkit/core';
import {
  apply,
  applyTemplates,
  chain,
  mergeWith,
  move,
  Rule,
  SchematicContext,
  strings,
  Tree,
  url,
} from '@angular-devkit/schematics';
import { findNode } from '@schematics/angular/utility/ast-utils';
import * as ts from 'typescript';
export function generateModule(options: any): Rule {
  return (_tree: Tree, _context: SchematicContext) => {
    // Get the path to the text file
    const layoutPath = `/src/path../../app/modules/layout/layout-routing.module.ts`;
    const layoutContent = _tree.read(layoutPath)?.toString('utf-8');
    const routesPath = `/src/path../../app/core/constants/routes.ts`;
    const routesContent = _tree.read(routesPath)?.toString('utf-8');
    let newRoutesContent = routesContent?.replace(
      "filter = 'filter',",
      `filter = 'filter',${strings.camelize(options.name)} = '${strings.dasherize(options.name)}',
    `
    );
    newRoutesContent =
      newRoutesContent.substring(0, newRoutesContent.length - 4) +
      `{
    name: availableRoutes.${strings.camelize(options.name)},
    url: availableRoutes.${strings.camelize(options.name)},
    needed_permission: permissions.m1_module,
    icon: '',
    children: [
      {
        name: availableRoutes.${strings.camelize(options.name)} + '.title',
        url: '/',
        icon: '',
      },
    ],
  },
]
    `;
    const newLayoutContent = layoutContent?.replace(
      'children: [',
      `children: [
        {
        path: availableRoutes.${strings.camelize(options.name)},
        data: {
          breadcrumb: availableRoutes.${strings.camelize(options.name)},
          // needed_permission: permissions.m8_module,
        },
        loadChildren: () =>
          import('../${strings.dasherize(options.name)}/${strings.dasherize(
        options.name
      )}.module').then(m => m.${strings.classify(options.name)}Module),
      },`
    );
    _tree.overwrite(routesPath, newRoutesContent);
    _tree.overwrite(layoutPath, newLayoutContent);

    const templateSource = apply(url('./files'), [
      applyTemplates({
        classify: strings.classify,
        dasherize: strings.dasherize,
        camelize: strings.camelize,
        name: options.name,
      }),
      move(normalize(`/src/path../../${options.path}/${strings.dasherize(options.name)}`)),
    ]);
    return chain([mergeWith(templateSource)]);
  };
}
