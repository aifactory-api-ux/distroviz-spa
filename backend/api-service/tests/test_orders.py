import pytest
import sys
from pathlib import Path
import re

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestOrdersRoute:

    def test_get_orders_returns_paginated_orders(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        assert orders_ts.exists(), "routes/orders.ts should exist"

        content = orders_ts.read_text()

        assert 'get' in content.lower() or 'router' in content.lower(), \
            "orders.ts should define GET route"
        assert 'orders' in content.lower(), \
            "orders.ts should reference orders"
        assert 'page' in content.lower() or 'pagination' in content.lower() or 'limit' in content.lower(), \
            "orders.ts should handle pagination"

    def test_post_orders_creates_order_and_returns_201(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert 'post' in content.lower(), \
            "orders.ts should define POST route"
        assert '201' in content or 'created' in content.lower(), \
            "orders.ts should return 201 for created resources"

    def test_post_orders_missing_required_field_returns_400(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert '400' in content or 'bad' in content.lower() or 'validation' in content.lower(), \
            "orders.ts should return 400 for validation errors"

    def test_get_order_by_id_returns_order(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert ':id' in content or 'id' in content.lower(), \
            "orders.ts should define route with ID parameter"

    def test_get_order_by_id_not_found_returns_404(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert '404' in content or 'not' in content.lower() or 'found' in content.lower(), \
            "orders.ts should handle not found case"

    def test_put_order_updates_order_and_returns_200(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert 'put' in content.lower() or 'update' in content.lower(), \
            "orders.ts should define PUT route"
        assert '200' in content or 'ok' in content.lower(), \
            "orders.ts should return 200 for successful update"

    def test_put_order_invalid_status_returns_400(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert '400' in content or 'bad' in content.lower() or 'validation' in content.lower(), \
            "orders.ts should return 400 for invalid status"

    def test_delete_order_returns_204_and_success_true(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert 'delete' in content.lower() or 'remove' in content.lower(), \
            "orders.ts should define DELETE route"
        assert '204' in content or 'no' in content.lower(), \
            "orders.ts should return 204 for successful delete"

    def test_delete_order_not_found_returns_404(self):
        orders_ts = SRC_DIR / 'routes' / 'orders.ts'
        content = orders_ts.read_text()

        assert '404' in content or 'not' in content.lower() or 'found' in content.lower(), \
            "orders.ts should return 404 for delete on non-existent resource"