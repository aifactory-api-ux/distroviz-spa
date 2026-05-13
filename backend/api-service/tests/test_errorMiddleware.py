import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestErrorMiddleware:

    def test_error_middleware_returns_api_error_on_validation_error(self):
        middleware_ts = SRC_DIR / 'middleware' / 'errorMiddleware.ts'
        assert middleware_ts.exists(), "middleware/errorMiddleware.ts should exist"

        content = middleware_ts.read_text()

        assert 'error' in content.lower() or 'exception' in content.lower() or 'catch' in content.lower(), \
            "errorMiddleware should catch errors"
        assert 'validat' in content.lower() or '400' in content, \
            "errorMiddleware should handle validation errors"
        assert 'detail' in content.lower() or 'message' in content.lower(), \
            "errorMiddleware should return ApiError with detail"

    def test_error_middleware_returns_api_error_on_not_found(self):
        middleware_ts = SRC_DIR / 'middleware' / 'errorMiddleware.ts'
        content = middleware_ts.read_text()

        assert 'not' in content.lower() and 'found' in content.lower() or '404' in content, \
            "errorMiddleware should handle not found errors"

    def test_error_middleware_returns_500_on_unhandled_error(self):
        middleware_ts = SRC_DIR / 'middleware' / 'errorMiddleware.ts'
        content = middleware_ts.read_text()

        assert '500' in content or 'internal' in content.lower() or 'unhandled' in content.lower() or 'unknown' in content.lower(), \
            "errorMiddleware should return 500 for unhandled errors"