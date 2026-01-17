import adapter from "../../../index.ts";
import type { Config } from "@sveltejs/kit";

const config: Config = {
	kit: {
		adapter: adapter({
			fallback: '200.html'
		})
	}
};

export default config;
