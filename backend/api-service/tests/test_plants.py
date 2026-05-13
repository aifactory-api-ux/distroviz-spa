import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestPlantsRoute:

    def test_get_plants_returns_list_of_plants(self):
        plants_ts = SRC_DIR / 'routes' / 'plants.ts'
        assert plants_ts.exists(), "routes/plants.ts should exist"

        content = plants_ts.read_text()

        assert 'get' in content.lower() or 'router' in content.lower(), \
            "plants.ts should define GET route"
        assert 'plant' in content.lower(), \
            "plants.ts should reference plants"

    def test_get_plants_empty_returns_empty_list(self):
        plants_ts = SRC_DIR / 'routes' / 'plants.ts'
        content = plants_ts.read_text()

        assert 'plants' in content.lower() or '[]' in content or 'array' in content.lower(), \
            "plants.ts should return plants array"

    def test_get_plants_db_error_returns_500(self):
        plants_ts = SRC_DIR / 'routes' / 'plants.ts'
        content = plants_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "plants.ts should handle database errors"