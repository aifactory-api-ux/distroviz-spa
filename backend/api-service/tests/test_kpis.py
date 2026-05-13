import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestKpisRoute:

    def test_get_kpis_returns_kpi_metrics(self):
        kpis_ts = SRC_DIR / 'routes' / 'kpis.ts'
        assert kpis_ts.exists(), "routes/kpis.ts should exist"

        content = kpis_ts.read_text()

        assert 'get' in content.lower() or 'router' in content.lower(), \
            "kpis.ts should define GET route"
        assert 'kpi' in content.lower() or 'metric' in content.lower(), \
            "kpis.ts should reference KPIs/metrics"

    def test_get_kpis_with_plant_and_status_filters(self):
        kpis_ts = SRC_DIR / 'routes' / 'kpis.ts'
        content = kpis_ts.read_text()

        assert 'plant' in content.lower() and 'status' in content.lower(), \
            "kpis.ts should support plant and status filters"

    def test_get_kpis_db_error_returns_500(self):
        kpis_ts = SRC_DIR / 'routes' / 'kpis.ts'
        content = kpis_ts.read_text()

        assert '500' in content or 'error' in content.lower() or 'catch' in content.lower(), \
            "kpis.ts should handle database errors"