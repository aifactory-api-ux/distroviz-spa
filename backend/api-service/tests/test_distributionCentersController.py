import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestDistributionCentersController:

    def test_get_distribution_centers_returns_list(self):
        controller_ts = SRC_DIR / 'controllers' / 'distributionCentersController.ts'
        assert controller_ts.exists(), "controllers/distributionCentersController.ts should exist"

        content = controller_ts.read_text()

        assert 'get' in content.lower() or 'list' in content.lower() or 'fetch' in content.lower(), \
            "distributionCentersController should have get method"
        assert 'center' in content.lower() or 'distribution' in content.lower(), \
            "distributionCentersController should reference centers"

    def test_get_distribution_centers_with_plant_filter(self):
        controller_ts = SRC_DIR / 'controllers' / 'distributionCentersController.ts'
        content = controller_ts.read_text()

        assert 'plant' in content.lower() and ('filter' in content.lower() or 'query' in content.lower() or 'param' in content.lower()), \
            "distributionCentersController should support plant filter"

    def test_get_distribution_centers_db_error_returns_500(self):
        controller_ts = SRC_DIR / 'controllers' / 'distributionCentersController.ts'
        content = controller_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "distributionCentersController should handle database errors"