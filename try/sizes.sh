#!/bin/bash
mkdir -p out
# throwaway: compressed and raw size of every data file the site serves
U=https://m4roon3d.github.io/standfirst
curl -s $U/data/index.json -o idx.json
node -e 'const i=require("./idx.json");console.log(["index","now","breaking",...i.topics.map(t=>t.id),...i.topics.map(t=>"week/"+t.id)].join("\n"))' > files.txt
echo "file raw_kb gzip_kb" > out/sizes.txt
while read f; do r=$(curl -s -o /dev/null -w '%{size_download}' $U/data/$f.json); g=$(curl -s -H 'Accept-Encoding: gzip' -o /dev/null -w '%{size_download}' $U/data/$f.json); echo "$f $((r/1024)) $((g/1024))" >> out/sizes.txt; done < files.txt
for f in app.js app.css art.js cover.js look.js; do r=$(curl -s -o /dev/null -w '%{size_download}' $U/$f); g=$(curl -s -H 'Accept-Encoding: gzip' -o /dev/null -w '%{size_download}' $U/$f); echo "$f $((r/1024)) $((g/1024))" >> out/sizes.txt; done
node -e 'const i=require("./idx.json");console.log("topics",i.topics.length,"sources",i.sources.length,"keys",Object.keys(i).join(","))' >> out/sizes.txt
