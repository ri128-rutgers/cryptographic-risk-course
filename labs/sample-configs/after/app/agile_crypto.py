# Lab fixture: the same signing function rewritten for agility.
# The algorithm is named in configuration, not in code, and recorded with every signature.
import json
from cryptography.hazmat.primitives.asymmetric import ed25519, mldsa

REGISTRY = {
    "ed25519": ed25519.Ed25519PrivateKey,
    "ml-dsa-65": mldsa.MLDSA65PrivateKey,
}

def load_policy(path="crypto-policy.json"):
    with open(path) as fh:
        return json.load(fh)            # e.g. {"signature": "ml-dsa-65", "accept": ["ml-dsa-65", "ed25519"]}

def new_key(policy):
    return REGISTRY[policy["signature"]].generate()

def sign(policy, key, message: bytes) -> dict:
    return {"alg": policy["signature"], "sig": key.sign(message).hex()}

def verify(policy, public_keys: dict, envelope: dict, message: bytes) -> bool:
    if envelope["alg"] not in policy["accept"]:
        return False                    # retired algorithms are refused by policy, with no code change
    public_keys[envelope["alg"]].verify(bytes.fromhex(envelope["sig"]), message)
    return True
