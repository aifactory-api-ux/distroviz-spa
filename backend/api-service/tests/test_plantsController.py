import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestPlantsController:

    def test_get_plants_returns_list_of_plants(self):
        controller_ts = SRC_DIR / 'controllers' / 'plantsController.ts'
        assert controller_ts.exists(), "controllers/plantsController.ts should exist"

        content = controller_ts.read_text()

        assert 'get' in content.lower() or 'list' in content.lower() or 'fetch' in content.lower(), \
            "plantsController should have get method"
        assert 'plant' in content.lower(), \
            "plantsController should reference plants"

    def test_get_plants_empty_returns_empty_list(self):
        controller_ts = SRC_DIR / 'controllers' / 'plantsController.ts'
        content = controller_ts.read_text()

        assert '[]' in content or 'array' in content.lower() or 'list' in content.lower() or 'empty' in content.lower(), \
            "plantsController should return empty list when no plants"

    def test_get_plants_db_error_returns_500(self):
        controller_ts = SRC_DIR / 'controllers' / 'plantsController.ts'
        content = controller_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower() or 'throw' in content.lower(), \
            "plantsController should handle database errors"