#!/bin/sh
# ./build.sh        builds the site into dist/
# ./build.sh sync   refreshes data/projects.json first; more arguments go to the crawler
set -eu
cd "$(dirname "$0")"
mkdir -p target
if [ "${1:-}" = sync ]; then
  shift
  blood build sync.main -o target/sync
  exec ./target/sync "$@"
fi
blood build arcade.bw_call -o target/arcade.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
blood build site.main -o target/site
./target/site
