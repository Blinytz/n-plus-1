#!/bin/sh
# à lancer avant chaque envoi
cd "$(dirname "$0")/.." && V=$(cat *.js index.html manifest.webmanifest lib/* icones/* | grep -av "^const VERSION=" | sha1sum | cut -c1-10) && sed -i "s/VERSION=.[0-9a-f]*./VERSION='$V'/" sw.js && echo "version $V"
