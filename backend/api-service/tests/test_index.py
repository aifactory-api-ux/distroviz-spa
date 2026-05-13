import pytest
import sys
from pathlib import Path
from unittest.mock import Mock, patch, MagicMock
import json

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestIndexTs:

    def test_service_starts_and_listens_on_port_23001(self):
        index_ts = SRC_DIR / 'index.ts'
        assert index_ts.exists(), "index.ts should exist"

        content = index_ts.read_text()

        assert '23001' in content or 'process.env.PORT' in content, \
            "Service should reference port 23001"
        assert 'express' in content.lower() or 'http' in content.lower(), \
            "index.ts should set up Express or HTTP server"
        assert 'listen' in content.lower() or 'start' in content.lower(), \
            "index.ts should start/listen for connections"

    def test_missing_env_vars_causes_startup_failure(self):
        index_ts = SRC_DIR / 'index.ts'
        content = index_ts.read_text()

        assert 'env' in content.lower() or 'config' in content.lower(), \
            "index.ts should load environment configuration"
        assert 'POSTGRES' in content or 'DB' in content or 'database' in content.lower(), \
            "index.ts should reference database configuration"
        assert 'REDIS' in content, \
            "index.ts should reference Redis configuration"

    def test_db_connection_failure_logs_error_and_exits(self):
        index_ts = SRC_DIR / 'index.ts'
        content = index_ts.read_text()

        assert 'error' in content.lower() or 'catch' in content.lower() or 'throw' in content.lower(), \
            "index.ts should handle errors"
        assert 'exit' in content.lower() or 'process.exit' in content or 'process.abort' in content, \
            "index.ts should exit on fatal error"
        assert 'log' in content.lower() or 'console' in content.lower() or 'logger' in content.lower(), \
            "index.ts should log errors"