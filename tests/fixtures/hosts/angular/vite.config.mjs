import {transformAsync} from '@babel/core';
import linker from '@angular/compiler-cli/linker/babel';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [{
    name: 'angular-linker',
    enforce: 'pre',
    // ngc compiles the consumer and Baft source; the linker handles Angular's prebuilt packages.
    async transform(code, id) {
      if (!id.replaceAll('\\', '/').includes('/node_modules/@angular/') || !code.includes('ɵɵngDeclare')) return;
      return await transformAsync(code, {
        filename: id,
        configFile: false,
        babelrc: false,
        plugins: [linker],
        sourceMaps: true,
      });
    },
  }],
});
