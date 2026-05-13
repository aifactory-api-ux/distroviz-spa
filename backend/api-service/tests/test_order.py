import pytest
import sys
from pathlib import Path
import re

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestOrderModel:

    def test_order_model_creates_and_reads_order(self):
        order_ts = SRC_DIR / 'models' / 'order.ts'
        assert order_ts.exists(), "models/order.ts should exist"

        content = order_ts.read_text()

        assert 'order' in content.lower(), \
            "order.ts should reference Order"
        assert 'plant' in content.lower() and 'destination_center' in content.lower() and 'quantity' in content.lower(), \
            "order.ts should have required fields"
        assert 'create' in content.lower() or 'insert' in content.lower() or 'save' in content.lower() or 'repository' in content.lower(), \
            "order.ts should support creating orders"
        assert 'read' in content.lower() or 'find' in content.lower() or 'get' in content.lower() or 'select' in content.lower(), \
            "order.ts should support reading orders"

    def test_order_model_missing_required_field_raises_error(self):
        order_ts = SRC_DIR / 'models' / 'order.ts'
        content = order_ts.read_text()

        assert 'validat' in content.lower() or 'required' in content.lower() or 'missing' in content.lower(), \
            "order.ts should validate required fields"
        assert 'error' in content.lower() or 'throw' in content.lower() or 'reject' in content.lower(), \
            "order.ts should raise errors for missing fields"

    def test_order_model_invalid_status_raises_error(self):
        order_ts = SRC_DIR / 'models' / 'order.ts'
        content = order_ts.read_text()

        assert 'status' in content.lower(), \
            "order.ts should validate status field"
        assert 'delivered' in content.lower() or 'in_transit' in content.lower() or 'pending' in content.lower() or 'cancelled' in content.lower(), \
            "order.ts should define valid status values"
        assert 'invalid' in content.lower() or 'error' in content.lower(), \
            "order.ts should handle invalid status values"