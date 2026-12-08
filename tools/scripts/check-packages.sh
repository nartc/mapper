#!/usr/bin/env bash
# Validate each built package's published metadata and type resolutions.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

failed=0
for package in core classes pojos nestjs mikro sequelize; do
    dir="dist/packages/$package"
    if [[ ! -f "$dir/package.json" ]]; then
        printf '%s: dist not found — run pnpm run package first\n' "$package" >&2
        failed=1
        continue
    fi
    printf '\n──────── @automapper/%s ────────\n' "$package"
    node --input-type=module -e '
        import { readFileSync } from "node:fs";
        const [file] = process.argv.slice(1);
        const expected = JSON.parse(readFileSync("package.json", "utf8")).engines.node;
        const { name, engines } = JSON.parse(readFileSync(file, "utf8"));
        if (engines?.node !== expected) {
            console.error(`${name}: expected engines.node ${expected}, found ${engines?.node ?? "(missing)"}`);
            process.exit(1);
        }
    ' "$dir/package.json" || failed=1
    pnpm exec publint "$dir" || failed=1
    # These packages are ESM-only by design.
    pnpm exec attw --pack "$dir" --ignore-rules cjs-resolves-to-esm || failed=1
done

if (( failed )); then
    printf '\n✗ package contract check failed\n' >&2
    exit 1
fi
printf '\n✔ all packages pass publint + attw\n'
