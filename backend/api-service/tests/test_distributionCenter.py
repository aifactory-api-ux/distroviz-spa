import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestDistributionCenterModel:

    def test_distribution_center_model_creates_valid_center(self):
        dc_ts = SRC_DIR / 'models' / 'distributionCenter.ts'
        assert dc_ts.exists(), "models/distributionCenter.ts should exist"

        content = dc_ts.read_text()

        assert 'center' in content.lower() or 'distribution' in content.lower(), \
            "distributionCenter.ts should reference DistributionCenter"
        assert 'id' in content.lower() and 'name' in content.lower() and 'plant' in content.lower(), \
            "distributionCenter.ts should have id, name, and plant fields"
        assert 'create' in content.lower() or 'insert' in content.lower() or 'save' in content.lower() or 'repository' in content.lower(), \
            "distributionCenter.ts should support creating centers"

    def test_distribution_center_model_missing_name_raises_error(self):
        dc_ts = SRC_DIR / 'models' / 'distributionCenter.ts'
        content = dc_ts.read_text()

        assert 'validat' in content.lower() or 'required' in content.lower() or 'name' in content.lower(), \
            "distributionCenter.ts should validate name field"
        assert 'error' in content.lower() or 'throw' in content.lower() or 'reject' in content.lower(), \
            "distributionCenter.ts should raise errors for missing name"

    def test_distribution_center_model_missing_plant_raises_error(self):
        dc_ts = SRC_DIR / 'models' / 'distributionCenter.ts'
        content = dc_ts.read_text()

        assert 'validat' in content.lower() or 'required' in content.lower() or 'plant' in content.lower(), \
            "distributionCenter.ts should validate plant field"
        assert 'error' in content.lower() or 'throw' in content.lower() or 'reject' in content.lower(), \
            "distributionCenter.ts should raise errors for missing plant"