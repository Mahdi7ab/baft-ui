import {defineConfig} from 'vite';

export default defineConfig(async ({command}) => {
  if (command !== 'serve') return {};
  const {baftAiDevPlugin} = await import('../ai/vite-middleware');
  return {plugins: [baftAiDevPlugin()]};
});
