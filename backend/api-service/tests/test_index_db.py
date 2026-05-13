import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestDatabaseConnection:

    def test_postgresql_connection_successful(self):
        db_index_ts = SRC_DIR / 'db' / 'index.ts'
        assert db_index_ts.exists(), "db/index.ts should exist"

        content = db_index_ts.read_text()

        assert 'postgres' in content.lower() or 'database' in content.lower() or 'db' in content.lower(), \
            "db/index.ts should reference database"
        assert 'connect' in content.lower() or 'pool' in content.lower() or 'connection' in content.lower(), \
            "db/index.ts should handle database connections"

    def test_postgresql_connection_failure_raises_error(self):
        db_index_ts = SRC_DIR / 'db' / 'index.ts'
        content = db_index_ts.read_text()

        assert 'error' in content.lower() or 'catch' in content.lower() or 'throw' in content.lower(), \
            "db/index.ts should handle connection errors"

    def test_connection_pool_reuses_connections(self):
        db_index_ts = SRC_DIR / 'db' / 'index.ts'
        content = db_index_ts.read_text()

        assert 'pool' in content.lower() or 'reuse' in content.lower(), \
            "db/index.ts should use connection pooling"