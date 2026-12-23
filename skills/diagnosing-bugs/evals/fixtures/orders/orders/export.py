"""CSV export of orders."""

EXPORT_CAP = 500


def export_rows(orders):
    rows = [f'{o["id"]},{o["placed_at"]},{o["total"]}' for o in orders]
    return rows[:EXPORT_CAP]
