from pathlib import Path
from config import DATASETS_DIR

print("DATASETS_DIR:", DATASETS_DIR)
print("Files in datasets folder:")

for file_path in DATASETS_DIR.iterdir():
    print(f"  {file_path.name} - is_dir: {file_path.is_dir()}")
    if file_path.is_file():
        print(f"    sample in name? {'sample' in file_path.name.lower()}")
