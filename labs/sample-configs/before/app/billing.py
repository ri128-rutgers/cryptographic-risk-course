# Lab fixture: application code with hard-coded cryptographic choices
import hashlib
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes

def new_signing_key():
    return rsa.generate_private_key(public_exponent=65537, key_size=1024)

def fingerprint(record: bytes) -> str:
    return hashlib.md5(record).hexdigest()

def sign(key, message: bytes) -> bytes:
    return key.sign(message, padding.PKCS1v15(), hashes.SHA1())
