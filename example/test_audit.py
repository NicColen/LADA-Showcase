"""Cross-check the four demo states and the probability calculation."""

from fractions import Fraction
from itertools import product
import unittest

from encounters import FRAMES, audit, crossing_probability, scenario


class AuditTests(unittest.TestCase):
    def test_all_four_states(self):
        cases = {
            (True, False): [("ABC", "test"), ("D", "train"), ("E", "validation")],
            (True, True): [("ABC", "HOLD"), ("D", "train"), ("E", "validation")],
            (False, False): [("AB", "test"), ("C", "validation"), ("D", "train"), ("E", "validation")],
            (False, True): [("AB", "test"), ("C", "train"), ("D", "train"), ("E", "validation")],
        }
        for switches, expected in cases.items():
            with self.subTest(switches=switches):
                groups = audit(scenario(*switches))
                self.assertEqual([("".join(g["photos"]), g["decision"]) for g in groups], expected)
                self.assertEqual(sum(g["crosses"] for g in groups), 1)
        self.assertEqual(scenario(), FRAMES)

    def test_independent_draws_by_enumeration(self):
        # Assign probabilities 14/20, 3/20 and 3/20 to the three outcomes.
        outcomes = "T" * 14 + "V" * 3 + "E" * 3
        for n in (1, 2, 3):
            crosses = sum(len(set(result)) > 1 for result in product(outcomes, repeat=n))
            self.assertEqual(crossing_probability(n), Fraction(crosses, 20**n))

    def test_invalid_group_size(self):
        for size in (0, -1, 1.5, True):
            with self.assertRaises(ValueError):
                crossing_probability(size)


if __name__ == "__main__":
    unittest.main()
