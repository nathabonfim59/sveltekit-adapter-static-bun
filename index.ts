import { path } from 'bun'
import type { Adapter } from "@sveltejs/kit";

export interface AdapterOptions {
  pages?: string;
  assets?: string;
  fallback?: string;
  precompress?: boolean;
  strict?: boolean;
}

export default function(options?: AdapterOptions): Adapter {
  return {
    name: "adapter",
    async adapt(builder) {
      if (options?.fallback && builder.config.kit.router.type !== "hash") 
        throw new Error('Encountered dynamic routes');

      const {
        pages = 'build',
        assets = pages,
        fallback,
        precompress
      } = options ?? {};

      builder.rimraf(assets);
      builder.rimraf(pages);

      builder.generateEnvModule();
      builder.writeClient(assets);
      builder.writePrerendered(pages);

      if (fallback)
        await builder.generateFallback(path.join(pages, fallback));

      if (precompress) {
        builder.log.minor('Compressing assets and pages');
        if (pages === assets) {
          await builder.compress(assets);
        } else {
          await Promise.all([builder.compress(assets), builder.compress(pages)]);
        }
      }
    },
  };
}
