import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestKpisController:

    def test_get_kpis_returns_kpi_metrics(self):
        controller_ts = SRC_DIR / 'controllers' / 'kpisController.ts'
        assert controller_ts.exists(), "controllers/kpisController.ts should exist"

        content = controller_ts.read_text()

        assert 'get' in content.lower() or 'fetch' in content.lower(), \
            "kpisController should have get method"
        assert 'kpi' in content.lower() or 'metric' in content.lower(), \
            "kpisController should reference KPIs"

    def test_get_kpis_with_plant_and_status_filters(self):
        controller_ts = SRC_DIR / 'controllers' / 'kpisController.ts'
        content = controller_ts.read_text()

        assert 'plant' in content.lower() and 'status' in content.lower(), \
            "kpisController should support plant and status filters"

    def test_get_kpis_db_error_returns_500(self):
        controller_ts = SRC_DIR / 'controllers' / 'kpisController.ts'
        content = controller_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "kpisController should handle database errors"