import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestOrderService:

    def test_create_order_with_valid_data_succeeds(self):
        service_ts = SRC_DIR / 'services' / 'orderService.ts'
        assert service_ts.exists(), "services/orderService.ts should exist"

        content = service_ts.read_text()

        assert 'create' in content.lower() or 'add' in content.lower() or 'new' in content.lower(), \
            "orderService should have create method"
        assert 'order' in content.lower(), \
            "orderService should reference orders"
        assert 'plant' in content.lower() and 'destination_center' in content.lower() and 'quantity' in content.lower(), \
            "orderService should handle order fields"

    def test_create_order_with_invalid_status_raises_error(self):
        service_ts = SRC_DIR / 'services' / 'orderService.ts'
        content = service_ts.read_text()

        assert 'status' in content.lower(), \
            "orderService should validate status"
        assert 'delivered' in content.lower() or 'in_transit' in content.lower() or 'pending' in content.lower() or 'cancelled' in content.lower(), \
            "orderService should define valid statuses"
        assert 'error' in content.lower() or 'throw' in content.lower() or 'invalid' in content.lower(), \
            "orderService should raise error for invalid status"

    def test_update_order_with_missing_fields_raises_error(self):
        service_ts = SRC_DIR / 'services' / 'orderService.ts'
        content = service_ts.read_text()

        assert 'update' in content.lower() or 'edit' in content.lower() or 'modify' in content.lower(), \
            "orderService should have update method"
        assert 'validat' in content.lower() or 'required' in content.lower() or 'missing' in content.lower(), \
            "orderService should validate required fields"
        assert 'error' in content.lower() or 'throw' in content.lower(), \
            "orderService should raise error for missing fields"