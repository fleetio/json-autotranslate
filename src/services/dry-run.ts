import { TranslationService, TString } from '.';
import chalk from 'chalk';

export class DryRun implements TranslationService {
  public name = 'Dry Run';

  async initialize() {}

  supportsLanguage() {
    return true;
  }

  async translateStrings(strings: TString[]) {
    // Ignore empty strings for now
    const nonEmptyStrings = strings.filter((str) => str && !!str.value.trim())

    if (nonEmptyStrings.length > 0) {
      console.log(`├─┌── Translatable strings:`);

      for (const { key, value } of strings) {
        console.log(`│ ├──── ${key !== value ? `(${key}) ` : ''}${value}`);
      }

      process.stdout.write(chalk`│ └── {green.bold Done}`);
    } else {
      process.stdout.write(chalk`│ └── {green.bold None}`);
    }

    return [];
  }
}
