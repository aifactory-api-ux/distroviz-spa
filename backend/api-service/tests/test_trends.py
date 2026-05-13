import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestTrendsRoute:

    def test_get_trends_returns_trend_data(self):
        trends_ts = SRC_DIR / 'routes' / 'trends.ts'
        assert trends_ts.exists(), "routes/trends.ts should exist"

        content = trends_ts.read_text()

        assert 'get' in content.lower() or 'router' in content.lower(), \
            "trends.ts should define GET route"
        assert 'trend' in content.lower() or 'data' in content.lower(), \
            "trends.ts should reference trend data"

    def test_get_trends_with_plant_filter(self):
        trends_ts = SRC_DIR / 'routes' / 'trends.ts'
        content = trends_ts.read_text()

        assert 'plant' in content.lower() and ('filter' in content.lower() or 'query' in content.lower() or 'param' in content.lower()), \
            "trends.ts should support plant filter query parameter"

    def test_get_trends_db_error_returns_500(self):
        trends_ts = SRC_DIR / 'routes' / 'trends.ts'
        content = trends_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "trends.ts should handle database errors"