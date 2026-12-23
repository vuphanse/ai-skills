"""Turns an article title into a URL slug."""
import re


def slugify(title):
    lowered = title.strip().lower()
    return re.sub(r"[^a-z0-9]+", "-", lowered).lstrip("-")
