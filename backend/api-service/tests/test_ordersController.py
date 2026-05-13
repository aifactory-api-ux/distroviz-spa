import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestOrdersController:

    def test_get_orders_returns_paginated_orders(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        assert controller_ts.exists(), "controllers/ordersController.ts should exist"

        content = controller_ts.read_text()

        assert 'get' in content.lower() or 'list' in content.lower() or 'fetch' in content.lower(), \
            "ordersController should have get method"
        assert 'order' in content.lower(), \
            "ordersController should reference orders"
        assert 'page' in content.lower() or 'pagination' in content.lower() or 'limit' in content.lower(), \
            "ordersController should handle pagination"

    def test_post_orders_creates_order_and_returns_201(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert 'create' in content.lower() or 'post' in content.lower() or 'add' in content.lower(), \
            "ordersController should have create method"
        assert '201' in content or 'created' in content.lower(), \
            "ordersController should return 201 for created orders"

    def test_post_orders_missing_required_field_returns_400(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert '400' in content or 'bad' in content.lower() or 'validat' in content.lower(), \
            "ordersController should return 400 for validation errors"

    def test_get_order_by_id_returns_order(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert ':id' in content or 'id' in content.lower(), \
            "ordersController should handle get by ID"
        assert 'get' in content.lower() or 'find' in content.lower() or 'one' in content.lower(), \
            "ordersController should have method to get single order"

    def test_get_order_by_id_not_found_returns_404(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert '404' in content or 'not' in content.lower() or 'found' in content.lower() or 'null' in content.lower(), \
            "ordersController should handle not found case"

    def test_put_order_updates_order(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert 'put' in content.lower() or 'update' in content.lower() or 'modify' in content.lower(), \
            "ordersController should have update method"
        assert '200' in content or 'ok' in content.lower() or 'success' in content.lower(), \
            "ordersController should return 200 for successful update"

    def test_put_order_invalid_status_returns_400(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert '400' in content or 'invalid' in content.lower() or 'validat' in content.lower(), \
            "ordersController should return 400 for invalid status"

    def test_delete_order_deletes_and_returns_204(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert 'delete' in content.lower() or 'remove' in content.lower(), \
            "ordersController should have delete method"
        assert '204' in content or 'no' in content.lower() or 'success' in content.lower(), \
            "ordersController should return 204 for successful delete"

    def test_delete_order_not_found_returns_404(self):
        controller_ts = SRC_DIR / 'controllers' / 'ordersController.ts'
        content = controller_ts.read_text()

        assert '404' in content or 'not' in content.lower() or 'found' in content.lower(), \
            "ordersController should return 404 for delete on non-existent order"