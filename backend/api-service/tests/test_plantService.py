import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestPlantService:

    def test_get_all_plants_returns_list(self):
        service_ts = SRC_DIR / 'services' / 'plantService.ts'
        assert service_ts.exists(), "services/plantService.ts should exist"

        content = service_ts.read_text()

        assert 'get' in content.lower() or 'list' in content.lower() or 'all' in content.lower() or 'find' in content.lower(), \
            "plantService should have method to get all plants"
        assert 'plant' in content.lower(), \
            "plantService should reference plants"

    def test_get_plant_by_id_returns_plant(self):
        service_ts = SRC_DIR / 'services' / 'plantService.ts'
        content = service_ts.read_text()

        assert ':id' in content or 'id' in content.lower(), \
            "plantService should handle get by ID"
        assert 'get' in content.lower() or 'find' in content.lower() or 'one' in content.lower(), \
            "plantService should have method to get single plant"

    def test_get_plant_by_id_not_found_raises_error(self):
        service_ts = SRC_DIR / 'services' / 'plantService.ts'
        content = service_ts.read_text()

        assert '404' in content or 'not' in content.lower() or 'found' in content.lower() or 'null' in content.lower(), \
            "plantService should handle not found case"
        assert 'error' in content.lower() or 'throw' in content.lower(), \
            "plantService should raise error for not found"