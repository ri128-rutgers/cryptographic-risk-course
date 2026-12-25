#!/usr/bin/env bash
# Renewal drill: reissue every certificate in a lab certificate authority and time it.
# Usage: ./renewal_drill.sh [count] [days] [key-algorithm]
#   count          number of server certificates to issue (default 25)
#   days           validity of each certificate (default 47)
#   key-algorithm  ec (default), rsa, or ML-DSA-65 (needs OpenSSL 3.5 or later)
# Everything happens in a temporary folder with a throwaway lab CA. Nothing touches real systems.
# The point: when issuance is a script, changing lifetime or algorithm is a parameter.
set -euo pipefail
count="${1:-25}"; days="${2:-47}"; alg="${3:-ec}"
work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT; cd "$work"
genkey() { case "$alg" in
  ec)  openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out "$1" 2>/dev/null;;
  rsa) openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out "$1" 2>/dev/null;;
  *)   openssl genpkey -algorithm "$alg" -out "$1" 2>/dev/null;;
esac; }
genkey ca.key
openssl req -x509 -new -key ca.key -out ca.pem -subj "/CN=Renewal Drill Lab CA" -days 365 \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign" 2>/dev/null
start=$(date +%s.%N)
for i in $(seq 1 "$count"); do
  genkey "s$i.key"
  openssl req -new -key "s$i.key" -subj "/CN=svc$i.lab.example" -out "s$i.csr" 2>/dev/null
  printf "subjectAltName=DNS:svc%s.lab.example\nbasicConstraints=CA:FALSE\nextendedKeyUsage=serverAuth\n" "$i" > ext.cnf
  openssl x509 -req -in "s$i.csr" -CA ca.pem -CAkey ca.key -CAcreateserial -out "s$i.pem" -days "$days" -extfile ext.cnf 2>/dev/null
  openssl verify -CAfile ca.pem "s$i.pem" >/dev/null
done
end=$(date +%s.%N)
size=$(wc -c < s1.pem)
awk -v n="$count" -v s="$start" -v e="$end" -v d="$days" -v a="$alg" -v z="$size" \
  'BEGIN{t=e-s; printf "Issued and verified %d certificates (%s, %d days, %d bytes each) in %.2f s: %.0f ms each\n", n, a, d, z, t, 1000*t/n}'
echo "$(openssl version)"
