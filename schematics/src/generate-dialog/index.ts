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

export function generateDialog(options: any): Rule {
  return (_tree: Tree, _context: SchematicContext) => {
    const moduleName = options.module.split(' ').join('-').toLowerCase();
    const modulePath = `/src/path../../app/modules/${moduleName}/${moduleName}.module.ts`;
    const moduleContent = _tree.read(modulePath)?.toString('utf-8');
    let newModuleContent = moduleContent.replace(
      `import { NgModule } from '@angular/core';`,
      `import { NgModule } from '@angular/core';
import { ${strings.classify(options.name)}Dialog } from './shared/dialogs/${strings.dasherize(
        options.name
      )}/${strings.dasherize(options.name)}.dialog';
  `
    );
    newModuleContent = newModuleContent.replace(
      `declarations: [`,
      `declarations: [ ${strings.classify(options.name)}Dialog,`
    );
    _tree.overwrite(modulePath, newModuleContent);
    const templateSource = apply(url('./files'), [
      applyTemplates({
        classify: strings.classify,
        dasherize: strings.dasherize,
        camelize: strings.camelize,
        name: options.name,
      }),
      move(normalize(`/src/path../../app/modules/${moduleName}/shared/dialogs/${strings.dasherize(options.name)}`)),
    ]);
    return chain([mergeWith(templateSource)]);
  };
}
