"""Reads settings from a .env file."""


def load(path=".env"):
    settings = {}
    with open(path) as handle:
        for line in handle:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            parts = line.split("=")
            settings[parts[0]] = parts[1]
    return settings
