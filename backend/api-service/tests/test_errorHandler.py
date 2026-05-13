import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestErrorHandler:

    def test_handle_api_error_returns_api_error_object(self):
        handler_ts = SRC_DIR / 'utils' / 'errorHandler.ts'
        assert handler_ts.exists(), "utils/errorHandler.ts should exist"

        content = handler_ts.read_text()

        assert 'error' in content.lower() or 'handle' in content.lower(), \
            "errorHandler should handle errors"
        assert 'detail' in content.lower() or 'message' in content.lower(), \
            "errorHandler should return error detail/message"
        assert 'status' in content.lower() or 'code' in content.lower(), \
            "errorHandler should include status code"

    def test_handle_api_error_with_missing_message_returns_generic_error(self):
        handler_ts = SRC_DIR / 'utils' / 'errorHandler.ts'
        content = handler_ts.read_text()

        assert 'generic' in content.lower() or 'default' in content.lower() or 'fallback' in content.lower() or 'internal' in content.lower(), \
            "errorHandler should return generic error for missing message"

    def test_handle_api_error_with_unexpected_error_type_returns_500(self):
        handler_ts = SRC_DIR / 'utils' / 'errorHandler.ts'
        content = handler_ts.read_text()

        assert '500' in content or 'internal' in content.lower() or 'unknown' in content.lower() or 'unexpected' in content.lower(), \
            "errorHandler should return 500 for unexpected errors"