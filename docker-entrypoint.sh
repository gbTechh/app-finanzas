#!/bin/sh
set -e

mkdir -p "$(dirname "${DATABASE_URL#file:}")" 2>/dev/null || true

# Se llama a los binarios directamente (no via "pnpm ...") para que el
# arranque del contenedor no dependa de red: pnpm re-verifica el lockfile
# en cada invocación, lo que en este runtime (sin los build scripts
# aprobados) aborta el arranque.
./node_modules/.bin/prisma migrate deploy
./node_modules/.bin/tsx infrastructure/seed.ts

exec ./node_modules/.bin/next start
