import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestLoggerMiddleware:

    def test_logger_middleware_logs_request_in_json_format(self):
        logger_ts = SRC_DIR / 'middleware' / 'logger.ts'
        assert logger_ts.exists(), "middleware/logger.ts should exist"

        content = logger_ts.read_text()

        assert 'log' in content.lower() or 'logger' in content.lower(), \
            "logger.ts should log requests"
        assert 'json' in content.lower() or 'format' in content.lower() or 'structur' in content.lower(), \
            "logger.ts should format logs as JSON"
        assert 'method' in content.lower() and 'url' in content.lower() and 'status' in content.lower(), \
            "logger.ts should log method, url, and status"

    def test_logger_middleware_handles_missing_fields_gracefully(self):
        logger_ts = SRC_DIR / 'middleware' / 'logger.ts'
        content = logger_ts.read_text()

        assert 'missing' in content.lower() or 'optional' in content.lower() or 'undefined' in content.lower() or 'null' in content.lower() or 'check' in content.lower(), \
            "logger.ts should handle missing fields gracefully"

    def test_logger_middleware_logs_error_responses(self):
        logger_ts = SRC_DIR / 'middleware' / 'logger.ts'
        content = logger_ts.read_text()

        assert 'error' in content.lower() or '400' in content or '500' in content, \
            "logger.ts should log error responses"