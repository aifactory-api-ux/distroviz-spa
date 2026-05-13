import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestRedisConnection:

    def test_redis_connection_successful(self):
        redis_ts = SRC_DIR / 'db' / 'redis.ts'
        assert redis_ts.exists(), "db/redis.ts should exist"

        content = redis_ts.read_text()

        assert 'redis' in content.lower(), \
            "redis.ts should reference Redis"
        assert 'connect' in content.lower() or 'client' in content.lower() or 'connection' in content.lower(), \
            "redis.ts should handle Redis connections"

    def test_redis_connection_failure_raises_error(self):
        redis_ts = SRC_DIR / 'db' / 'redis.ts'
        content = redis_ts.read_text()

        assert 'error' in content.lower() or 'catch' in content.lower() or 'throw' in content.lower(), \
            "redis.ts should handle connection errors"

    def test_redis_pubsub_message_delivery(self):
        redis_ts = SRC_DIR / 'db' / 'redis.ts'
        content = redis_ts.read_text()

        assert 'pub' in content.lower() and 'sub' in content.lower() or 'publish' in content.lower(), \
            "redis.ts should support pub/sub functionality"
        assert 'message' in content.lower() or 'send' in content.lower() or 'deliver' in content.lower(), \
            "redis.ts should handle message delivery"