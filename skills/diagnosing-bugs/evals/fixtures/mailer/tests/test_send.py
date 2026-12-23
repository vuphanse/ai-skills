import unittest

from mailer.gateway import FakeGateway
from mailer.send import send_refund_email

REFUND = {"id": "R-1001", "email": "customer@example.invalid"}


class SendTest(unittest.TestCase):
    def test_sends_once(self):
        gateway = FakeGateway()
        self.assertEqual(send_refund_email(gateway, REFUND), 1)
        self.assertEqual(len(gateway.delivered), 1)

    def test_retries_when_refused(self):
        gateway = FakeGateway(refuse=2)
        self.assertEqual(send_refund_email(gateway, REFUND), 3)
        self.assertEqual(len(gateway.delivered), 1)


if __name__ == "__main__":
    unittest.main()
