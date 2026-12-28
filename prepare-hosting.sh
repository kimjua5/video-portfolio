# Prepare only version-controlled, public site files in a fresh directory.
set -eu
cd "$(dirname "$0")"
if [ -e hosting-public ]; then
  echo 'hosting-public already exists. Use a fresh checkout to avoid including stale files.' >&2
  exit 1
fi
mkdir hosting-public
git archive HEAD index.html design.html styles.css script.js assets | tar -x -C hosting-public
printf '%s\n' 'Prepared public portfolio files. No calendar or database files included.'
