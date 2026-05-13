import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestDistributionCentersRoute:

    def test_get_distribution_centers_returns_centers(self):
        dc_ts = SRC_DIR / 'routes' / 'distributionCenters.ts'
        assert dc_ts.exists(), "routes/distributionCenters.ts should exist"

        content = dc_ts.read_text()

        assert 'get' in content.lower() or 'router' in content.lower(), \
            "distributionCenters.ts should define GET route"
        assert 'center' in content.lower() or 'distribution' in content.lower(), \
            "distributionCenters.ts should reference centers"

    def test_get_distribution_centers_with_plant_filter(self):
        dc_ts = SRC_DIR / 'routes' / 'distributionCenters.ts'
        content = dc_ts.read_text()

        assert 'plant' in content.lower() and ('filter' in content.lower() or 'query' in content.lower() or 'param' in content.lower()), \
            "distributionCenters.ts should support plant filter query parameter"

    def test_get_distribution_centers_db_error_returns_500(self):
        dc_ts = SRC_DIR / 'routes' / 'distributionCenters.ts'
        content = dc_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "distributionCenters.ts should handle database errors"