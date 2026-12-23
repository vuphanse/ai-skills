import unittest

from slugs.slugify import slugify


class SlugifyTest(unittest.TestCase):
    def test_words(self):
        self.assertEqual(slugify("Hello World"), "hello-world")

    def test_leading_punctuation(self):
        self.assertEqual(slugify("...And Then"), "and-then")


if __name__ == "__main__":
    unittest.main()
