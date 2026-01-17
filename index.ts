import type { Adapter } from "@sveltejs/kit";

export interface AdapterOptions {
  pages?: string;
  assets?: string;
  fallback?: string;
  precompress?: boolean;
  strict?: boolean;
}

export default function (options?: AdapterOptions): Adapter {
  return {
    name: "adapter",
    async adapt({}) {
      // Implementation here
    },
  };
}
