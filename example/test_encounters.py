"""Regression tests for the synthetic example, independent of LADA."""

import unittest
from dataclasses import replace

from encounters import FRAMES, Frame, connected_frames, resolve


class EncounterTests(unittest.TestCase):
    def test_indirect_identity_link_keeps_all_three_together(self):
        groups = connected_frames(FRAMES)
        self.assertEqual([[f.name for f in g] for g in groups], [["A", "B", "C"], ["D"], ["E"]])
        self.assertEqual([resolve(g) for g in groups], ["test", "train", "validation"])

    def test_order_does_not_change_groups(self):
        self.assertEqual(connected_frames(FRAMES[::-1]), connected_frames(FRAMES))

    def test_machine_only_photo_cannot_join_a_protected_test_group(self):
        changed = (*FRAMES[:2], replace(FRAMES[2], machine_only=True))
        self.assertEqual(resolve(connected_frames(changed)[0]), "HOLD")
        self.assertEqual(FRAMES[0].frozen, "test")

    def test_two_incompatible_prior_releases_are_held(self):
        self.assertEqual(resolve((FRAMES[0], replace(FRAMES[1], frozen="train"))), "HOLD")

    def test_machine_only_group_is_restricted_to_training(self):
        self.assertEqual(resolve((replace(FRAMES[3], proposed="test"),)), "train")

    def test_identical_strings_across_different_fields_do_not_link(self):
        second = Frame("B", "other", "train", ("dawn",))
        self.assertEqual(len(connected_frames((FRAMES[0], second))), 2)

    def test_conflicting_unprotected_proposals_require_review(self):
        self.assertEqual(resolve((replace(FRAMES[0], frozen=None), FRAMES[1])), "HOLD")

    def test_repeated_photo_identifier_is_rejected(self):
        with self.assertRaises(ValueError):
            connected_frames((FRAMES[0], FRAMES[0]))

    def test_empty_evidence_is_rejected(self):
        for invalid in (Frame("X", "", "train"), Frame("X", "noon", "test", ("",))):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                connected_frames((invalid,))

    def test_unknown_split_is_rejected(self):
        for invalid in (replace(FRAMES[0], proposed="other"), replace(FRAMES[0], frozen="other")):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                resolve((invalid,))

    def test_empty_input_produces_no_groups(self):
        self.assertEqual(connected_frames(()), [])


if __name__ == "__main__":
    unittest.main()
