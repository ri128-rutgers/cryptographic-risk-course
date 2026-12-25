# Lab environment for the Cryptographic Risk and Agility courses.
# Debian 13 (trixie) ships OpenSSL 3.5, which includes ML-KEM, ML-DSA and SLH-DSA.
# Written for this course and not built or run in the course build environment: build it once and
# run `openssl list -kem-algorithms | grep -i mlkem` to confirm before a class relies on it.
FROM debian:trixie-slim
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates git curl less nano bash-completion \
      openssl openssh-client python3 python3-pip python3-venv \
      nmap dnsutils tshark jq zip \
    && rm -rf /var/lib/apt/lists/*
RUN pip3 install --no-cache-dir --break-system-packages "cryptography>=46" semgrep "cyclonedx-python-lib[validation]"
RUN useradd -m -s /bin/bash learner
USER learner
WORKDIR /workspace
