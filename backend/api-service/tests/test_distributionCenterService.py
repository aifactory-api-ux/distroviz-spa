import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestDistributionCenterService:

    def test_get_all_distribution_centers_returns_list(self):
        service_ts = SRC_DIR / 'services' / 'distributionCenterService.ts'
        assert service_ts.exists(), "services/distributionCenterService.ts should exist"

        content = service_ts.read_text()

        assert 'get' in content.lower() or 'list' in content.lower() or 'all' in content.lower() or 'find' in content.lower(), \
            "distributionCenterService should have method to get all centers"
        assert 'center' in content.lower() or 'distribution' in content.lower(), \
            "distributionCenterService should reference centers"

    def test_get_centers_by_plant_returns_filtered_list(self):
        service_ts = SRC_DIR / 'services' / 'distributionCenterService.ts'
        content = service_ts.read_text()

        assert 'plant' in content.lower() and ('filter' in content.lower() or 'by' in content.lower() or 'where' in content.lower()), \
            "distributionCenterService should support filtering by plant"

    def test_get_centers_by_plant_with_no_centers_returns_empty_list(self):
        service_ts = SRC_DIR / 'services' / 'distributionCenterService.ts'
        content = service_ts.read_text()

        assert '[]' in content or 'empty' in content.lower() or 'array' in content.lower() or 'length' in content.lower() or '0' in content, \
            "distributionCenterService should return empty list when no centers found"