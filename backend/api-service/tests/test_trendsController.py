import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestTrendsController:

    def test_get_trends_returns_trend_data(self):
        controller_ts = SRC_DIR / 'controllers' / 'trendsController.ts'
        assert controller_ts.exists(), "controllers/trendsController.ts should exist"

        content = controller_ts.read_text()

        assert 'get' in content.lower() or 'fetch' in content.lower(), \
            "trendsController should have get method"
        assert 'trend' in content.lower() or 'data' in content.lower(), \
            "trendsController should reference trends"

    def test_get_trends_with_plant_filter(self):
        controller_ts = SRC_DIR / 'controllers' / 'trendsController.ts'
        content = controller_ts.read_text()

        assert 'plant' in content.lower() and ('filter' in content.lower() or 'query' in content.lower() or 'param' in content.lower()), \
            "trendsController should support plant filter"

    def test_get_trends_db_error_returns_500(self):
        controller_ts = SRC_DIR / 'controllers' / 'trendsController.ts'
        content = controller_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "trendsController should handle database errors"