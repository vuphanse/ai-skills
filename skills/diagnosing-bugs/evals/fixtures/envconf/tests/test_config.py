import os
import tempfile
import unittest

from app import config


class ConfigTest(unittest.TestCase):
    def test_reads_plain_values(self):
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, ".env")
            with open(path, "w") as handle:
                handle.write("# comment\nAPI_BASE=https://example.invalid\nTIMEOUT_SECONDS=30\n")
            settings = config.load(path)
        self.assertEqual(settings["TIMEOUT_SECONDS"], "30")
        self.assertEqual(settings["API_BASE"], "https://example.invalid")


if __name__ == "__main__":
    unittest.main()
