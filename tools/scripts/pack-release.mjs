import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [version, output] = process.argv.slice(2);
if (!version || !output) throw new Error('usage: node tools/scripts/pack-release.mjs <version> <output-directory>');

const root = fileURLToPath(new URL('../../', import.meta.url));
const { engines } = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const packages = ['core', 'classes', 'pojos', 'nestjs', 'mikro', 'sequelize'];
const names = new Set(packages.map((pkg) => `@automapper/${pkg}`));
const destination = resolve(output);
mkdirSync(destination, { recursive: true });

for (const pkg of packages) {
    const cwd = resolve(root, 'dist/packages', pkg);
    const [packed] = JSON.parse(execFileSync('npm', [
        'pack', '--json', '--ignore-scripts', '--pack-destination', destination,
    ], { cwd, encoding: 'utf8' }));
    const filename = `automapper-${pkg}-${version}.tgz`;
    if (packed.filename !== filename) {
        throw new Error(`expected ${filename}, packed ${packed.filename}`);
    }
    const tarball = resolve(destination, filename);
    const manifest = JSON.parse(execFileSync('tar', ['-xOf', tarball, 'package/package.json'], { encoding: 'utf8' }));
    if (manifest.name !== `@automapper/${pkg}` || manifest.version !== version || manifest.engines?.node !== engines.node) {
        throw new Error(`unexpected name, version, or node engine in ${filename}`);
    }
    for (const [peer, range] of Object.entries(manifest.peerDependencies ?? {})) {
        if (names.has(peer) && range !== version) {
            throw new Error(`${manifest.name}: expected ${peer} peer ${version}, found ${range}`);
        }
    }
    console.log(`verified ${filename} (node ${manifest.engines.node})`);
}
