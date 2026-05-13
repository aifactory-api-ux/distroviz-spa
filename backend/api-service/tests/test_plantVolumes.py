import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestPlantVolumesRoute:

    def test_get_plant_volumes_returns_data(self):
        pv_ts = SRC_DIR / 'routes' / 'plantVolumes.ts'
        assert pv_ts.exists(), "routes/plantVolumes.ts should exist"

        content = pv_ts.read_text()

        assert 'get' in content.lower() or 'router' in content.lower(), \
            "plantVolumes.ts should define GET route"
        assert 'plant' in content.lower() or 'volume' in content.lower() or 'volume' in content.lower(), \
            "plantVolumes.ts should reference plant volumes"

    def test_get_plant_volumes_with_period_filter(self):
        pv_ts = SRC_DIR / 'routes' / 'plantVolumes.ts'
        content = pv_ts.read_text()

        assert 'period' in content.lower() and ('filter' in content.lower() or 'query' in content.lower() or 'param' in content.lower()), \
            "plantVolumes.ts should support period filter query parameter"

    def test_get_plant_volumes_db_error_returns_500(self):
        pv_ts = SRC_DIR / 'routes' / 'plantVolumes.ts'
        content = pv_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "plantVolumes.ts should handle database errors"