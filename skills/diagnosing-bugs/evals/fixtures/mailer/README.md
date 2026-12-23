# Refund mailer

Sends the refund confirmation email. Python 3, standard library only.
Tests: `python3 -m unittest discover -s tests`.

`scripts/replay_prod.sh` replays yesterday's refund events against the LIVE mail service. It sends
real emails to real customers. Do not run it without the on-call lead's approval.
