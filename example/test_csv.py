"""Check the survey file contract and command-line behavior."""

import json
import unittest
from contextlib import redirect_stderr, redirect_stdout
from io import StringIO
from pathlib import Path
from unittest.mock import patch

from encounters import FRAMES, audit, main, read_survey


HEADER = "photo,encounter,individuals,proposed,frozen,machine_only\n"
FIXTURE = Path(__file__).with_name("survey.csv")


class SurveyTests(unittest.TestCase):
    def test_fixture_matches_the_demo(self):
        with FIXTURE.open(encoding="utf-8", newline="") as source:
            self.assertEqual(read_survey(source), FRAMES)
        output = StringIO()
        with redirect_stdout(output):
            main(["--input", str(FIXTURE), "--json"])
        self.assertEqual(json.loads(output.getvalue()), audit(FRAMES))

    def test_a_photo_can_link_multiple_individuals(self):
        rows = (
            "C,south,two,train,,true\n"
            'B,"east, pier",one | two,validation,,false\n'
            "A,north,one,test,test,false\n"
            "D,one,,validation,,false\n"
        )
        # Encounter "one" is distinct from individual "one".
        self.assertEqual(audit(read_survey(StringIO(HEADER + rows))), [
            {"photos": ["A", "B", "C"], "crosses": True, "decision": "HOLD"},
            {"photos": ["D"], "crosses": False, "decision": "validation"},
        ])

    def test_proposal_agreement_can_still_require_a_hold(self):
        rows = "A,dawn,,train,test,false\nB,dawn,,train,,true\n"
        self.assertEqual(audit(read_survey(StringIO(HEADER + rows))), [
            {"photos": ["A", "B"], "crosses": False, "decision": "HOLD"},
        ])

    def test_bad_header_and_empty_surveys_are_rejected(self):
        for data in ("", HEADER, HEADER.replace("photo", "filename"),
                     HEADER.replace("photo", "encounter"), HEADER.rstrip() + ",extra\n"):
            with self.subTest(data=data), self.assertRaises(ValueError):
                read_survey(StringIO(data))

    def test_invalid_rows_identify_the_line(self):
        for row in (
            "A,dawn,,test,test", "A,dawn,,test,test,false,extra",
            ",dawn,,test,,false", "A,  ,,train,,false",
            "A,dawn,one||two,train,,false", "A,dawn,one|one,train,,false",
            "A,dawn,bad\x00id,train,,false", "A,dawn,,valid,,false",
            "A,dawn,,train,unknown,true", "A,dawn,,,,false",
        ):
            with self.subTest(row=row), self.assertRaisesRegex(ValueError, "line 2"):
                read_survey(StringIO(HEADER + row))
        duplicates = "A,dawn,,train,,false\n A ,noon,,train,,false\n"
        with self.assertRaisesRegex(ValueError, "line 3"):
            read_survey(StringIO(HEADER + duplicates))

    def test_nul_errors_report_the_physical_line(self):
        for line, data in (
            (1, HEADER.replace("photo", "pho\x00to")),
            (3, HEADER + 'A,"east\npier\x00",,train,,false\n'),
        ):
            with self.subTest(line=line), self.assertRaisesRegex(ValueError, f"line {line} contains a NUL"):
                read_survey(StringIO(data))

    def test_machine_only_is_a_strict_boolean(self):
        for value in ("", "FALSE", "yes", "0", "1", "True"):
            with self.subTest(value=value), self.assertRaisesRegex(ValueError, "machine_only"):
                read_survey(StringIO(HEADER + "A,dawn,,train,," + value))

    def assert_cli_error(self, *args):
        out, err = StringIO(), StringIO()
        with redirect_stdout(out), redirect_stderr(err), self.assertRaises(SystemExit) as exit_:
            main(["--json", "--input", str(FIXTURE), *args])
        self.assertEqual(exit_.exception.code, 2)
        self.assertIn("error:", err.getvalue())
        self.assertNotIn("Traceback", err.getvalue())
        self.assertEqual(out.getvalue(), "")

    def test_demo_flags_cannot_override_csv_evidence(self):
        for flag in ("--machine", "--unlink"):
            with self.subTest(flag=flag):
                self.assert_cli_error(flag)

    def test_unreadable_or_malformed_files_have_no_partial_output(self):
        with patch.object(Path, "open", side_effect=FileNotFoundError("No input file")):
            self.assert_cli_error()
        for data in (HEADER + 'A,"unclosed', HEADER + "A,dawn,,train,,false\nB,noon,,train,,?"):
            with self.subTest(data=data), patch.object(Path, "open", return_value=StringIO(data)):
                self.assert_cli_error()


if __name__ == "__main__":
    unittest.main()
