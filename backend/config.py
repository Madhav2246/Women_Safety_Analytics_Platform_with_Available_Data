import os
from pathlib import Path


def _load_local_env() -> None:
    env_path = Path(__file__).with_name(".env")
    if not env_path.exists():
        return

    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue

        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def _parse_origins(raw_value: str) -> list[str]:
    return [origin.strip() for origin in raw_value.split(",") if origin.strip()]


def _get_port(raw_value: str) -> int:
    try:
        return int(raw_value)
    except ValueError:
        return 8000


PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATASETS_DIR = PROJECT_ROOT / "datasets"
RAW_DATA_DIR = DATASETS_DIR
PROCESSED_DATA_DIR = DATASETS_DIR / "processed"
MODELS_DIR = PROJECT_ROOT / "models"
REPORTS_DIR = PROJECT_ROOT / "reports"
FRONTEND_DIST_DIR = PROJECT_ROOT / "frontend" / "dist"

_load_local_env()

DEFAULT_FRONTEND_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
]

FRONTEND_ORIGINS = _parse_origins(os.getenv("FRONTEND_ORIGINS", "")) or DEFAULT_FRONTEND_ORIGINS
APP_HOST = os.getenv("HOST", "0.0.0.0")
APP_PORT = _get_port(os.getenv("PORT", "8000"))

PROCESSED_DATA_DIR.mkdir(parents=True, exist_ok=True)
MODELS_DIR.mkdir(parents=True, exist_ok=True)
REPORTS_DIR.mkdir(parents=True, exist_ok=True)
