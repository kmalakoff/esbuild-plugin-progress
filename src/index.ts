import type { Plugin, PluginBuild } from 'esbuild';
import ora from 'ora';

export interface Options {
  message?: string;
}

export default (options: Options = {}): Plugin => {
  const message = options.message || 'Building';
  const spinner = ora();
  let startedAt = Date.now();

  return {
    name: 'progress',
    setup(build: PluginBuild): void {
      build.onStart(() => {
        startedAt = Date.now();
        spinner.text = `${message}\n`;
        spinner.start();
      });
      build.onEnd((result) => {
        const elapsed = `${Date.now() - startedAt}ms`;
        result.errors.length ? spinner.fail(`Build failed. ${result.errors.length} error${result.errors.length > 1 ? 's' : ''} in ${elapsed}`) : spinner.succeed(`Build successful in ${elapsed}`);
      });
    },
  };
};
