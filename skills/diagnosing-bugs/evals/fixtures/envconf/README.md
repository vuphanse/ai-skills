# Report fetcher

Fetches the nightly report from the partner API. Python 3, standard library only.

- `app/config.py` reads settings from `.env`.
- `app/client.py` builds the request. `python3 -m app.check` checks the token against the partner's
  published fingerprint (`fingerprint.txt`) without calling the network: it prints `200 ok` or `401 rejected`.
- Tests: `python3 -m unittest discover -s tests`.
