#!/usr/bin/env python3
"""Measure real key, ciphertext and signature sizes and timings for classical and
post-quantum algorithms on this machine.

Usage:  python3 pqc_bench.py [--iterations 200] [--csv results.csv]
Requires the 'cryptography' package, version 46 or later, built on OpenSSL 3.5 or later.
Why it matters: size and speed differences drive most migration problems (packet
fragmentation, certificate chain size, constrained devices). Measure, do not assume.
"""
import argparse, csv, sys, time
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, ed25519, rsa, x25519, padding
try:
    from cryptography.hazmat.primitives.asymmetric import mlkem, mldsa
except ImportError:
    sys.exit("This 'cryptography' build has no ML-KEM/ML-DSA support. Upgrade: pip install -U cryptography")

RAW = (serialization.Encoding.Raw, serialization.PublicFormat.Raw)
DER = (serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)

def timed(fn, n):
    t = time.perf_counter()
    for _ in range(n):
        out = fn()
    return out, (time.perf_counter() - t) / n * 1000

def kem_row(name, cls, n):
    sk, t_gen = timed(cls.generate, n)
    pk = sk.public_key()
    (ss, ct), t_enc = timed(pk.encapsulate, n)
    ss2, t_dec = timed(lambda: sk.decapsulate(ct), n)
    assert ss == ss2
    return [name, "key establishment", "post-quantum (FIPS 203)", len(pk.public_bytes(*RAW)), len(ct), "", t_gen, t_enc, t_dec]

def ecdh_row(n):
    sk, t_gen = timed(x25519.X25519PrivateKey.generate, n)
    peer = x25519.X25519PrivateKey.generate().public_key()
    _, t_ex = timed(lambda: sk.exchange(peer), n)
    return ["X25519", "key establishment", "quantum-vulnerable", 32, 32, "", t_gen, t_ex, t_ex]

def sig_row(name, family, gen, sign, verify, pub_len, n):
    sk, t_gen = timed(gen, max(1, n // 20) if "RSA" in name else n)
    msg = b"cryptographic risk and migration lab"
    sig, t_sign = timed(lambda: sign(sk, msg), n)
    _, t_ver = timed(lambda: verify(sk.public_key(), sig, msg), n)
    return [name, "signature", family, pub_len(sk.public_key()), "", len(sig), t_gen, t_sign, t_ver]

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--iterations", type=int, default=200)
    ap.add_argument("--csv")
    a = ap.parse_args(); n = a.iterations
    rows = [ecdh_row(n), kem_row("ML-KEM-768", mlkem.MLKEM768PrivateKey, n), kem_row("ML-KEM-1024", mlkem.MLKEM1024PrivateKey, n)]
    pss = padding.PSS(mgf=padding.MGF1(hashes.SHA256()), salt_length=32)
    rows += [
        sig_row("RSA-2048 (PSS)", "quantum-vulnerable", lambda: rsa.generate_private_key(65537, 2048),
                lambda k, m: k.sign(m, pss, hashes.SHA256()), lambda p, s, m: p.verify(s, m, pss, hashes.SHA256()), lambda p: p.key_size // 8, n),
        sig_row("ECDSA P-256", "quantum-vulnerable", lambda: ec.generate_private_key(ec.SECP256R1()),
                lambda k, m: k.sign(m, ec.ECDSA(hashes.SHA256())), lambda p, s, m: p.verify(s, m, ec.ECDSA(hashes.SHA256())), lambda p: 65, n),
        sig_row("Ed25519", "quantum-vulnerable", ed25519.Ed25519PrivateKey.generate,
                lambda k, m: k.sign(m), lambda p, s, m: p.verify(s, m), lambda p: 32, n),
    ]
    for name, cls in (("ML-DSA-44", mldsa.MLDSA44PrivateKey), ("ML-DSA-65", mldsa.MLDSA65PrivateKey), ("ML-DSA-87", mldsa.MLDSA87PrivateKey)):
        rows.append(sig_row(name, "post-quantum (FIPS 204)", cls.generate, lambda k, m: k.sign(m), lambda p, s, m: p.verify(s, m), lambda p: len(p.public_bytes(*RAW)), n))
    head = ["Algorithm", "Use", "Family", "Public key (bytes)", "Ciphertext or share (bytes)", "Signature (bytes)", "Keygen (ms)", "Encap or sign (ms)", "Decap or verify (ms)"]
    print(f"{head[0]:<16}{'pubkey':>8}{'ct/share':>10}{'sig':>7}{'keygen ms':>11}{'enc/sign ms':>13}{'dec/verify ms':>15}")
    for r in rows:
        print(f"{r[0]:<16}{r[3]:>8}{str(r[4]):>10}{str(r[5]):>7}{r[6]:>11.3f}{r[7]:>13.3f}{r[8]:>15.3f}")
    if a.csv:
        with open(a.csv, "w", newline="") as fh:
            w = csv.writer(fh); w.writerow(head); w.writerows(rows)
        print("Wrote", a.csv)

if __name__ == "__main__":
    main()
