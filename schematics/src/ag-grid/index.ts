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

export function agGrid(options: any): Rule {
  return (_tree: Tree, _context: SchematicContext) => {
    const templateSource = apply(url('./files'), [
      applyTemplates({
        classify: strings.classify,
        dasherize: strings.dasherize,
        name: options.name,
      }),
      move(normalize(`/src/path../../${options.path}/${strings.dasherize(options.name)}`)),
    ]);
    return chain([mergeWith(templateSource)]);
  };
}
