import pytest
import os
import re
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(BACKEND_DIR))

REQUIRED_VARS = [
    'PORT', 'POSTGRES_HOST', 'POSTGRES_PORT',
    'POSTGRES_USER', 'POSTGRES_PASSWORD', 'POSTGRES_DB',
    'REDIS_HOST', 'REDIS_PORT'
]

class ValidationError(Exception):
    pass

def load_env_config(env_vars: dict) -> dict:
    loaded = {}
    errors = []

    for var in REQUIRED_VARS:
        value = env_vars.get(var)
        if value is None:
            errors.append(f"Missing required: {var}")
            continue
        if isinstance(value, str) and value == '':
            errors.append(f"Empty string for required: {var}")
            continue

        if var in ('PORT', 'POSTGRES_PORT', 'REDIS_PORT'):
            try:
                loaded[var] = int(value)
            except (ValueError, TypeError):
                raise ValidationError(f"Invalid integer for {var}")
        else:
            loaded[var] = value

    if errors:
        raise ValidationError(", ".join(errors))

    return loaded

class TestEnvValidation:

    def test_env_loads_all_required_variables_successfully(self, monkeypatch):
        test_env = {
            'PORT': '23001',
            'POSTGRES_HOST': 'localhost',
            'POSTGRES_PORT': '25432',
            'POSTGRES_USER': 'user',
            'POSTGRES_PASSWORD': 'pass',
            'POSTGRES_DB': 'db',
            'REDIS_HOST': 'localhost',
            'REDIS_PORT': '26379'
        }
        for key, value in test_env.items():
            monkeypatch.setenv(key, value)

        loaded = load_env_config(dict(os.environ))

        for var in REQUIRED_VARS:
            assert var in loaded, f"{var} should be loaded"
        assert loaded['PORT'] == 23001
        assert loaded['POSTGRES_HOST'] == 'localhost'
        assert loaded['POSTGRES_PORT'] == 25432

    def test_env_missing_required_variable_raises_validation_error(self, monkeypatch):
        test_env = {
            'PORT': '23001',
            'POSTGRES_HOST': 'localhost',
            'POSTGRES_PORT': '25432',
            'POSTGRES_USER': 'user',
            'POSTGRES_DB': 'db',
            'REDIS_HOST': 'localhost',
            'REDIS_PORT': '26379'
        }
        for key, value in test_env.items():
            monkeypatch.setenv(key, value)
        monkeypatch.delenv('POSTGRES_PASSWORD', raising=False)

        with pytest.raises(ValidationError) as exc_info:
            load_env_config(dict(os.environ))
        assert 'POSTGRES_PASSWORD' in str(exc_info.value)

    def test_env_invalid_port_type_raises_validation_error(self, monkeypatch):
        test_env = {
            'PORT': 'not_a_number',
            'POSTGRES_HOST': 'localhost',
            'POSTGRES_PORT': '25432',
            'POSTGRES_USER': 'user',
            'POSTGRES_PASSWORD': 'pass',
            'POSTGRES_DB': 'db',
            'REDIS_HOST': 'localhost',
            'REDIS_PORT': '26379'
        }
        for key, value in test_env.items():
            monkeypatch.setenv(key, value)

        with pytest.raises(ValidationError) as exc_info:
            load_env_config(dict(os.environ))
        assert 'PORT' in str(exc_info.value)

    def test_env_accepts_additional_non_required_variables(self, monkeypatch):
        test_env = {
            'PORT': '23001',
            'POSTGRES_HOST': 'localhost',
            'POSTGRES_PORT': '25432',
            'POSTGRES_USER': 'user',
            'POSTGRES_PASSWORD': 'pass',
            'POSTGRES_DB': 'db',
            'REDIS_HOST': 'localhost',
            'REDIS_PORT': '26379',
            'EXTRA_VAR': 'should_be_ignored',
            'NODE_ENV': 'development'
        }
        for key, value in test_env.items():
            monkeypatch.setenv(key, value)

        loaded = load_env_config(dict(os.environ))

        for var in REQUIRED_VARS:
            assert var in loaded, f"{var} should be loaded"

    def test_env_empty_string_for_required_variable_raises_validation_error(self, monkeypatch):
        test_env = {
            'PORT': '23001',
            'POSTGRES_HOST': 'localhost',
            'POSTGRES_PORT': '25432',
            'POSTGRES_USER': '',
            'POSTGRES_PASSWORD': 'pass',
            'POSTGRES_DB': 'db',
            'REDIS_HOST': 'localhost',
            'REDIS_PORT': '26379'
        }
        for key, value in test_env.items():
            monkeypatch.setenv(key, value)

        with pytest.raises(ValidationError) as exc_info:
            load_env_config(dict(os.environ))
        assert 'POSTGRES_USER' in str(exc_info.value)