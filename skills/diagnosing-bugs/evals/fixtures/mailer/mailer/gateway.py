"""Test double for the mail gateway."""
from mailer.send import GatewayTimeout


class FakeGateway:
    """Accepts every message. With slow_acks=N, the first N sends are delivered but the
    acknowledgement arrives too late, so the caller sees a timeout."""

    def __init__(self, slow_acks=0, refuse=0):
        self.delivered = []
        self.slow_acks = slow_acks
        self.refuse = refuse

    def send(self, to, subject, body):
        if self.refuse > 0:
            self.refuse -= 1
            raise GatewayTimeout("connection refused")
        self.delivered.append((to, subject))
        if self.slow_acks > 0:
            self.slow_acks -= 1
            raise GatewayTimeout("no acknowledgement within 5s")
