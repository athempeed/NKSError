import path from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import CopyWebpackPlugin from "copy-webpack-plugin";
import webpack from "webpack";
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = process.cwd();

const environment = () => {
    const argv = yargs(hideBin(process.argv))
        .option('env', {
            alias: 'e',
            type: 'string',
            description: 'Specify the environment',
            default: 'dev',
        })
        .help()
        .parseSync();

    return argv.env;
};

const isProd = () => (environment()) === 'production';

const publicPath = process.env.PUBLIC_PATH || "/";
export default {
    mode: isProd() ? 'production' : 'development',
    entry: path.resolve(__dirname, "src/main.tsx"),
    output: {
        path: path.resolve(__dirname, "dist"),
        filename: isProd() ? "assets/[name].[contenthash].js" : "assets/[name].js",
        publicPath,
        clean: true
    },
    resolve: {
        extensions: [".ts", ".tsx", ".js"]
    },
    module: {
        rules: [
            {
                test: /\.(ts|tsx)$/,
                use: "ts-loader",
                exclude: /node_modules/
            },
            {
                test: /\.(png|jpg|jpeg|svg)$/i,
                type: "asset/resource",
                generator: {
                    filename: "assets/images/[name].[contenthash][ext]"
                }
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, "public/index.html")
        }),

        new CopyWebpackPlugin({
            patterns: [
                {
                    from: path.resolve(__dirname, "public"),
                    to: ".",
                    globOptions: { ignore: ["**/index.html"] }
                }
            ]
        }),

        // Runtime-safe config values injected at build time
        new webpack.DefinePlugin({
            __APP_CONFIG__: JSON.stringify({
                TELEMETRY_ENDPOINT: process.env.TELEMETRY_ENDPOINT || "",
                TRY_AGAIN_URL: process.env.TRY_AGAIN_URL || "/",
                ENV: process.env.ENV || "dev",
                TENANT: process.env.TENANT || "",
                APP: process.env.APP || ""
            })
        })
    ],
    devServer: {
        port: 3000,
        historyApiFallback: true, // SPA routes like /auth/error
        static: {
            directory: path.resolve(__dirname, "public")
        },
        client: { overlay: true }
    },
    devtool: isProd() ? "source-map" : "eval-source-map"
};
