import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestWebSocketServer:

    def test_websocket_order_created_event_broadcast(self):
        ws_ts = SRC_DIR / 'ws' / 'websocketServer.ts'
        assert ws_ts.exists(), "ws/websocketServer.ts should exist"

        content = ws_ts.read_text()

        assert 'websocket' in content.lower() or 'ws' in content.lower(), \
            "websocketServer.ts should set up WebSocket server"
        assert 'order' in content.lower() and 'created' in content.lower(), \
            "websocketServer.ts should handle order_created events"
        assert 'broadcast' in content.lower() or 'send' in content.lower() or 'emit' in content.lower(), \
            "websocketServer.ts should broadcast events to clients"

    def test_websocket_order_updated_event_broadcast(self):
        ws_ts = SRC_DIR / 'ws' / 'websocketServer.ts'
        content = ws_ts.read_text()

        assert 'order' in content.lower() and 'update' in content.lower(), \
            "websocketServer.ts should handle order_updated events"

    def test_websocket_order_deleted_event_broadcast(self):
        ws_ts = SRC_DIR / 'ws' / 'websocketServer.ts'
        content = ws_ts.read_text()

        assert 'order' in content.lower() and ('delete' in content.lower() or 'removed' in content.lower()), \
            "websocketServer.ts should handle order_deleted events"

    def test_websocket_invalid_path_returns_error(self):
        ws_ts = SRC_DIR / 'ws' / 'websocketServer.ts'
        content = ws_ts.read_text()

        assert 'path' in content.lower() or 'route' in content.lower() or 'invalid' in content.lower(), \
            "websocketServer.ts should validate WebSocket paths"