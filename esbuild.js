const esbuild = require('esbuild');
const { argv } = process;

const isProduction = argv.includes('--production');
const isWatch = argv.includes('--watch');

async function build() {
    const ctx = await esbuild.context({
        entryPoints: ['src/extension.ts'],
        bundle: true,
        outfile: 'dist/extension.js',
        external: ['vscode'],
        format: 'cjs',
        platform: 'node',
        target: 'node18',
        sourcemap: !isProduction,
        minify: isProduction,
    });

    if (isWatch) {
        await ctx.watch();
        console.log('Watching for changes...');
    } else {
        await ctx.rebuild();
        await ctx.dispose();
        console.log('Build complete');
    }
}

build().catch(() => process.exit(1));
