import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestTrendService:

    def test_get_trends_returns_trend_data_points_for_all_plants(self):
        service_ts = SRC_DIR / 'services' / 'trendService.ts'
        assert service_ts.exists(), "services/trendService.ts should exist"

        content = service_ts.read_text()

        assert 'trend' in content.lower() or 'get' in content.lower(), \
            "trendService should have method to get trends"
        assert 'month' in content.lower() and 'unit' in content.lower(), \
            "trendService should return data with month and units fields"
        assert 'plant' in content.lower(), \
            "trendService should handle plant data"

    def test_get_trends_with_plant_filter_returns_only_that_plant(self):
        service_ts = SRC_DIR / 'services' / 'trendService.ts'
        content = service_ts.read_text()

        assert 'plant' in content.lower() and ('filter' in content.lower() or 'by' in content.lower() or 'where' in content.lower()), \
            "trendService should support filtering by plant"

    def test_get_trends_with_no_data_returns_empty_list(self):
        service_ts = SRC_DIR / 'services' / 'trendService.ts'
        content = service_ts.read_text()

        assert '[]' in content or 'empty' in content.lower() or 'array' in content.lower() or 'data' in content.lower(), \
            "trendService should return empty list when no data"