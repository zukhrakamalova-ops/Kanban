import pluginAutoprefixer from "autoprefixer";

export default {
	plugins: {
		autoprefixer: pluginAutoprefixer({
			grid: "autoplace",
		}),
	},
};
