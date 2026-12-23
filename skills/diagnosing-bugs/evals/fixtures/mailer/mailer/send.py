"""Sends refund confirmation emails through the mail gateway."""


class GatewayTimeout(Exception):
    pass


def send_refund_email(gateway, refund, attempts=3):
    """Returns the number of attempts used."""
    for attempt in range(1, attempts + 1):
        try:
            gateway.send(to=refund["email"], subject="Your refund", body=f'Refund {refund["id"]} is on its way.')
            return attempt
        except GatewayTimeout:
            if attempt == attempts:
                raise
    return attempts
