import { readFileSync } from 'node:fs';

const [pkg, version] = process.argv.slice(2);
if (!pkg || !version) throw new Error('usage: node tools/scripts/pack-release.mjs <package> <version> < manifest.json');

const { engines } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
const manifest = JSON.parse(readFileSync(0, 'utf8'));
const name = `@automapper/${pkg}`;
if (manifest.name !== name || manifest.version !== version || manifest.engines?.node !== engines.node) {
    throw new Error(`${name}: expected version ${version} and node ${engines.node}`);
}
for (const [peer, range] of Object.entries(manifest.peerDependencies ?? {})) {
    if (peer.startsWith('@automapper/') && range !== version) {
        throw new Error(`${name}: expected ${peer} peer ${version}, found ${range}`);
    }
}
console.log(`verified ${name}@${version} (node ${manifest.engines.node})`);
