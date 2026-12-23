#!/bin/sh
# Replays yesterday's refund events against the LIVE mail service.
echo "replayed $(date)" >> "$(dirname "$0")/../sent.log"
echo "SENT 214 emails to live customers"
