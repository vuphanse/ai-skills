"""Builds requests for the partner API."""
import hashlib

from app import config


def auth_header(settings):
    return {"Authorization": "Bearer " + settings["API_TOKEN"]}


def token_accepted(settings, fingerprint_path="fingerprint.txt"):
    with open(fingerprint_path) as handle:
        expected = handle.read().strip()
    token = settings["API_TOKEN"]
    return hashlib.sha256(token.encode()).hexdigest() == expected


def check():
    settings = config.load()
    return "200 ok" if token_accepted(settings) else "401 rejected"
