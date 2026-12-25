#!/usr/bin/env python3
"""Agility drill: change a signing algorithm by editing policy, with no code change.

Usage:  python3 labs/scripts/agility_drill.py

Uses labs/sample-configs/after/app/agile_crypto.py. Shows the three stages of a real
algorithm change: (1) the old algorithm in use, (2) the new one introduced while the old
one is still accepted, (3) the old one retired by policy. Requires 'cryptography' with
ML-DSA support (version 46 or later on OpenSSL 3.5 or later).
"""
import os, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "sample-configs", "after", "app"))
import agile_crypto as ac

msg = b"wire transfer 4471 approved"
t0 = time.perf_counter()

print("Stage 1. Policy: sign with ed25519; accept ed25519")
policy = {"signature": "ed25519", "accept": ["ed25519"]}
keys = {"ed25519": ac.new_key(policy)}
pubs = {"ed25519": keys["ed25519"].public_key()}
old_env = ac.sign(policy, keys["ed25519"], msg)
print(f"  signed with {old_env['alg']}, signature {len(old_env['sig'])//2} bytes, verifies: {ac.verify(policy, pubs, old_env, msg)}")

print("Stage 2. Policy edited: sign with ml-dsa-65; accept ml-dsa-65 and ed25519")
policy = {"signature": "ml-dsa-65", "accept": ["ml-dsa-65", "ed25519"]}
keys["ml-dsa-65"] = ac.new_key(policy)
pubs["ml-dsa-65"] = keys["ml-dsa-65"].public_key()
new_env = ac.sign(policy, keys["ml-dsa-65"], msg)
print(f"  signed with {new_env['alg']}, signature {len(new_env['sig'])//2} bytes, verifies: {ac.verify(policy, pubs, new_env, msg)}")
print(f"  earlier ed25519 signature still verifies: {ac.verify(policy, pubs, old_env, msg)}")

print("Stage 3. Policy edited: accept ml-dsa-65 only (ed25519 retired)")
policy = {"signature": "ml-dsa-65", "accept": ["ml-dsa-65"]}
print(f"  ml-dsa-65 signature verifies: {ac.verify(policy, pubs, new_env, msg)}")
print(f"  ed25519 signature accepted: {ac.verify(policy, pubs, old_env, msg)}")

print(f"Lines of application code changed: 0. Elapsed: {(time.perf_counter()-t0)*1000:.0f} ms")
print("In production the elapsed time is dominated by key distribution, testing and change approval. Measure that.")
