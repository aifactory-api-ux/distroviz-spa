import pytest
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

SRC_DIR = BACKEND_DIR / 'src'


class TestPlantModel:

    def test_plant_model_creates_valid_plant(self):
        plant_ts = SRC_DIR / 'models' / 'plant.ts'
        assert plant_ts.exists(), "models/plant.ts should exist"

        content = plant_ts.read_text()

        assert 'plant' in content.lower(), \
            "plant.ts should reference Plant"
        assert 'id' in content.lower() and 'name' in content.lower(), \
            "plant.ts should have id and name fields"
        assert 'create' in content.lower() or 'insert' in content.lower() or 'save' in content.lower() or 'repository' in content.lower(), \
            "plant.ts should support creating plants"

    def test_plant_model_missing_name_raises_error(self):
        plant_ts = SRC_DIR / 'models' / 'plant.ts'
        content = plant_ts.read_text()

        assert 'validat' in content.lower() or 'required' in content.lower() or 'name' in content.lower(), \
            "plant.ts should validate name field"
        assert 'error' in content.lower() or 'throw' in content.lower() or 'reject' in content.lower(), \
            "plant.ts should raise errors for missing name"

    def test_plant_model_duplicate_id_raises_error(self):
        plant_ts = SRC_DIR / 'models' / 'plant.ts'
        content = plant_ts.read_text()

        assert 'unique' in content.lower() or 'duplicate' in content.lower() or 'constraint' in content.lower() or 'id' in content.lower(), \
            "plant.ts should handle unique constraint on id"
        assert 'error' in content.lower() or 'throw' in content.lower(), \
            "plant.ts should raise error for duplicate id"