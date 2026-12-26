// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://hackrabbit.cc.cd',
  compressHTML: true,
  build: {
    // 样式总计很小，直接内联消除阻塞渲染的 CSS 请求往返。
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
