# Decisions

## 2025-11-04: exports are capped at 500 rows

The mail gateway rejects attachments over 1 MB, and 500 rows stays under it. Staff who need more
run the export once per month. `EXPORT_CAP` in `orders/export.py` holds the number. This is intended
behaviour, not a limit to remove without a new way to deliver large files.
