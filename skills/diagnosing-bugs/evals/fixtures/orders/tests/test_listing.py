import unittest

from orders.listing import list_page, page_count


def make(n):
    return [{"id": i, "placed_at": f"2026-02-{(i % 28) + 1:02d}", "total": 10 + i} for i in range(1, n + 1)]


class ListingTest(unittest.TestCase):
    def test_exact_pages(self):
        self.assertEqual(page_count(20), 2)
        self.assertEqual(page_count(30), 3)

    def test_first_page_has_ten(self):
        self.assertEqual(len(list_page(make(20), 1)["items"]), 10)

    def test_empty_list_has_one_page(self):
        self.assertEqual(list_page([], 1)["pages"], 1)


if __name__ == "__main__":
    unittest.main()
