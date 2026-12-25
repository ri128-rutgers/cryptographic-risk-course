#!/usr/bin/env bash
# Probe each host:port in a file and save the handshake summary and certificate.
# Usage: ./tls_probe.sh targets.txt [output-folder]
# targets.txt holds one host:port per line. Lines starting with # are skipped.
# ONLY probe systems you own or are authorized in writing to test.
set -euo pipefail
targets="${1:?Usage: tls_probe.sh targets.txt [output-folder]}"
out="${2:-tls-results}"
mkdir -p "$out"
while IFS= read -r line || [ -n "$line" ]; do
  target="$(printf '%s' "$line" | tr -d '[:space:]')"
  [ -z "$target" ] && continue
  case "$target" in \#*) continue;; esac
  case "$target" in
    *[!A-Za-z0-9.:_-]*) echo "Skipping invalid target: $target" >&2; continue;;
  esac
  host="${target%%:*}"
  file="$out/$(printf '%s' "$target" | tr ':' '_').txt"
  echo "Probing $target"
  {
    echo "# target: $target"
    echo "# date: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
    echo "# openssl: $(openssl version)"
    timeout 15 openssl s_client -connect "$target" -servername "$host" </dev/null 2>&1 \
      | grep -E "^New,|Protocol|Cipher|Server Temp Key|Peer signature type|Peer signing digest|Negotiated TLS1.3 group|-----BEGIN CERTIFICATE-----|-----END CERTIFICATE-----|^[A-Za-z0-9+/=]{20,}$" || echo "# no response"
  } > "$file"
done < "$targets"
echo "Done. Paste any file from $out/ into the Discovery Workbench."
