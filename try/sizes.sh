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
# how many stories carry an AI summary, among those two or more outlets carry
mkdir -p dl && while read f; do case $f in week/*) ;; *) curl -s $U/data/$f.json -o dl/$(echo $f|tr / _).json;; esac; done < files.txt
node -e 'const fs=require("fs");let n=0,m=0,a=0,w=0,tot=0;for(const f of fs.readdirSync("dl")){let d;try{d=JSON.parse(fs.readFileSync("dl/"+f))}catch{continue}if(!d.stories)continue;for(const s of d.stories){tot++;if(s.out.length>1){m++;if(s.ai&&s.ai.s)a++;if(s.ai&&s.ai.w)w++}}}console.log("stories",tot,"with 2+ outlets",m,"with AI summary",a,"with why",w)' >> out/sizes.txt
