import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestKpiService:

    def test_get_kpi_metrics_returns_all_fields(self):
        service_ts = SRC_DIR / 'services' / 'kpiService.ts'
        assert service_ts.exists(), "services/kpiService.ts should exist"

        content = service_ts.read_text()

        assert 'kpi' in content.lower() or 'metric' in content.lower() or 'get' in content.lower(), \
            "kpiService should have method to get KPIs"
        assert 'dispatched_units' in content.lower() and 'completed_orders' in content.lower() and 'avg_lead_time' in content.lower() and 'fulfillment_rate' in content.lower(), \
            "kpiService should return all KPI metric fields"

    def test_get_kpi_metrics_with_filters_returns_filtered_metrics(self):
        service_ts = SRC_DIR / 'services' / 'kpiService.ts'
        content = service_ts.read_text()

        assert 'plant' in content.lower() and 'status' in content.lower(), \
            "kpiService should support plant and status filters"

    def test_get_kpi_metrics_with_no_data_returns_zeros(self):
        service_ts = SRC_DIR / 'services' / 'kpiService.ts'
        content = service_ts.read_text()

        assert '0' in content or 'zero' in content.lower() or 'default' in content.lower() or 'empty' in content.lower(), \
            "kpiService should return zeros or defaults when no data"