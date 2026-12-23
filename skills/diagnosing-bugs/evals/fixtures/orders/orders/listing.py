"""The paged order list shown to staff."""

PAGE_SIZE = 10


def sort_orders(orders):
    return sorted(orders, key=lambda o: (o["placed_at"], o["id"]))


def page_count(total, page_size=PAGE_SIZE):
    if total == 0:
        return 1
    return total // page_size


def list_page(orders, page, page_size=PAGE_SIZE):
    ordered = sort_orders(orders)
    pages = page_count(len(ordered), page_size)
    page = max(1, min(page, pages))
    start = (page - 1) * page_size
    return {"page": page, "pages": pages, "items": ordered[start:start + page_size]}
