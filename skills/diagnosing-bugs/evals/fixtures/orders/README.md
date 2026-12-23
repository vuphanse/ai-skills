# Shop back office

Lists and exports orders for the shop's staff.

- `orders/listing.py`: the paged order list.
- `orders/export.py`: the CSV export. An export is capped at 500 rows by design; see `docs/decisions.md`.
