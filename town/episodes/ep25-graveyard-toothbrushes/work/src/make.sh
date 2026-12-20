#!/bin/bash
# joins work/src/*.js (in name order) into ../../story.js. Run after every edit: bash work/src/make.sh   (never edit story.js by hand)
cd "$(dirname "$0")" && cat [0-9]*.js > ../../story.js && node --check --input-type=module < ../../story.js && echo "story.js: $(wc -l < ../../story.js) lines OK"
