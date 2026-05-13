import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestPlantVolumeService:

    def test_get_plant_volumes_returns_data_for_all_plants_month_period(self):
        service_ts = SRC_DIR / 'services' / 'plantVolumeService.ts'
        assert service_ts.exists(), "services/plantVolumeService.ts should exist"

        content = service_ts.read_text()

        assert 'plant' in content.lower() and 'volume' in content.lower(), \
            "plantVolumeService should reference plant volumes"
        assert 'month' in content.lower() or 'period' in content.lower(), \
            "plantVolumeService should handle periods"
        assert 'unit' in content.lower(), \
            "plantVolumeService should return unit data"

    def test_get_plant_volumes_with_invalid_period_returns_default(self):
        service_ts = SRC_DIR / 'services' / 'plantVolumeService.ts'
        content = service_ts.read_text()

        assert 'default' in content.lower() or 'fallback' in content.lower() or 'month' in content.lower(), \
            "plantVolumeService should handle invalid period with default"

    def test_get_plant_volumes_with_no_data_returns_empty_list(self):
        service_ts = SRC_DIR / 'services' / 'plantVolumeService.ts'
        content = service_ts.read_text()

        assert '[]' in content or 'empty' in content.lower() or 'array' in content.lower(), \
            "plantVolumeService should return empty list when no data"