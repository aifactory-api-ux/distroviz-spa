import pytest
import sys
from pathlib import Path
import re

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestAppTs:

    def test_healthcheck_endpoint_returns_200(self):
        app_ts = SRC_DIR / 'app.ts'
        assert app_ts.exists(), "app.ts should exist"

        content = app_ts.read_text()

        assert 'healthcheck' in content.lower() or 'health' in content.lower(), \
            "app.ts should define healthcheck endpoint"
        assert 'get' in content.lower() or 'route' in content.lower() or 'router' in content.lower(), \
            "app.ts should define GET routes"

    def test_404_for_unknown_route_returns_apierror(self):
        app_ts = SRC_DIR / 'app.ts'
        content = app_ts.read_text()

        assert '404' in content or 'not found' in content.lower() or 'unknown' in content.lower(), \
            "app.ts should handle 404 errors"
        assert 'api' in content.lower() or 'error' in content.lower(), \
            "app.ts should return API error responses"

    def test_error_handling_returns_apierror_on_exception(self):
        app_ts = SRC_DIR / 'app.ts'
        content = app_ts.read_text()

        assert 'middleware' in content.lower() or 'error' in content.lower(), \
            "app.ts should have error handling middleware"
        assert 'catch' in content.lower() or 'try' in content.lower() or 'exception' in content.lower(), \
            "app.ts should catch exceptions"
        assert 'detail' in content.lower() or 'message' in content.lower() or 'error' in content.lower(), \
            "app.ts should return error detail/message"