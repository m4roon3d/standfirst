#!/bin/bash
# throwaway: a copy of the live data, plus the new files this change adds, made from it
set -e
U=https://m4roon3d.github.io/standfirst/data; D=site/data; mkdir -p $D/week
curl -sf $U/index.json -o $D/index.json; curl -sf $U/now.json -o $D/now.json; curl -sf $U/breaking.json -o $D/breaking.json
for t in $(node -e 'console.log(require("./site/data/index.json").topics.map(t=>t.id).join(" "))'); do curl -sf $U/$t.json -o $D/$t.json & curl -sf $U/week/$t.json -o $D/week/$t.json & wait; done
node try/build.mjs $D
