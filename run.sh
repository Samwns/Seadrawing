#!/bin/sh
# Launches Seadrawing. When OFS_HOME is set, magma.cast plugins use that
# compiler; otherwise the `ofs` on PATH is used.
cd "$(dirname "$0")"
[ -x ./seadrawing ] || ./build.sh || exit 1
if [ -n "$OFS_HOME" ]; then
  export OFS_MAGMA_OFSCC="$OFS_HOME/ofscc" OFS_STDLIB_PATH="$OFS_HOME/stdlib"
fi
exec ./seadrawing "$@"
