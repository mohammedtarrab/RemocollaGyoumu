import {
  Rule,
  SchematicContext,
  Tree,
  apply,
  applyTemplates,
  chain,
  mergeWith,
  move,
  strings,
  url,
} from '@angular-devkit/schematics';
import { normalize } from 'path';

// You don't have to export the function as default. You can also have more than one rule factory
// per file.
export function headerCell(_options: any): Rule {
  return (_tree: Tree, _context: SchematicContext) => {
    const moduleName = _options.module.split(' ').join('-').toLowerCase();
    const modulePath = `/src/path../../app/modules/${moduleName}/${moduleName}.module.ts`;
    const moduleContent = _tree.read(modulePath)?.toString('utf-8');
    let newModuleContent = moduleContent.replace(
      `import { NgModule } from '@angular/core';`,
      `import { NgModule } from '@angular/core';
import { ${strings.classify(_options.name)}HeaderCell } from './shared/cell-renderers/${strings.dasherize(
        _options.name
      )}-cell';
  `
    );
    newModuleContent = newModuleContent.replace(
      `declarations: [`,
      `declarations: [ ${strings.classify(_options.name)}HeaderCell,`
    );
    _tree.overwrite(modulePath, newModuleContent);
    const templateSource = apply(url('./files'), [
      applyTemplates({
        classify: strings.classify,
        dasherize: strings.dasherize,
        camelize: strings.camelize,
        name: _options.name,
      }),
      move(normalize(`/src/path../../app/modules/${moduleName}/shared/cell-renderers`)),
    ]);
    return chain([mergeWith(templateSource)]);
  };
}
