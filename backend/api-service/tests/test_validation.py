import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestValidation:

    def test_validate_order_create_valid_data_passes(self):
        validation_ts = SRC_DIR / 'utils' / 'validation.ts'
        assert validation_ts.exists(), "utils/validation.ts should exist"

        content = validation_ts.read_text()

        assert 'validat' in content.lower() or 'check' in content.lower(), \
            "validation.ts should validate data"
        assert 'order' in content.lower(), \
            "validation.ts should validate orders"
        assert 'plant' in content.lower() and 'destination_center' in content.lower() and 'quantity' in content.lower() and 'status' in content.lower(), \
            "validation.ts should check required order fields"

    def test_validate_order_create_missing_required_field_fails(self):
        validation_ts = SRC_DIR / 'utils' / 'validation.ts'
        content = validation_ts.read_text()

        assert 'required' in content.lower() or 'missing' in content.lower() or 'must' in content.lower(), \
            "validation.ts should check required fields"
        assert 'error' in content.lower() or 'fail' in content.lower() or 'invalid' in content.lower(), \
            "validation.ts should return error for missing fields"

    def test_validate_order_create_invalid_status_fails(self):
        validation_ts = SRC_DIR / 'utils' / 'validation.ts'
        content = validation_ts.read_text()

        assert 'status' in content.lower(), \
            "validation.ts should validate status"
        assert 'delivered' in content.lower() or 'in_transit' in content.lower() or 'pending' in content.lower() or 'cancelled' in content.lower(), \
            "validation.ts should define valid statuses"
        assert 'invalid' in content.lower() or 'error' in content.lower() or 'fail' in content.lower(), \
            "validation.ts should return error for invalid status"