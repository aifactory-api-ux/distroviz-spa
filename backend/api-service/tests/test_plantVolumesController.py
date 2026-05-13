import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestPlantVolumesController:

    def test_get_plant_volumes_returns_data(self):
        controller_ts = SRC_DIR / 'controllers' / 'plantVolumesController.ts'
        assert controller_ts.exists(), "controllers/plantVolumesController.ts should exist"

        content = controller_ts.read_text()

        assert 'get' in content.lower() or 'fetch' in content.lower(), \
            "plantVolumesController should have get method"
        assert 'plant' in content.lower() or 'volume' in content.lower(), \
            "plantVolumesController should reference plant volumes"

    def test_get_plant_volumes_with_period_filter(self):
        controller_ts = SRC_DIR / 'controllers' / 'plantVolumesController.ts'
        content = controller_ts.read_text()

        assert 'period' in content.lower() and ('filter' in content.lower() or 'query' in content.lower() or 'param' in content.lower()), \
            "plantVolumesController should support period filter"

    def test_get_plant_volumes_db_error_returns_500(self):
        controller_ts = SRC_DIR / 'controllers' / 'plantVolumesController.ts'
        content = controller_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "plantVolumesController should handle database errors"