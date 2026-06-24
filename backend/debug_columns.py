
import pandas as pd
from pathlib import Path
from config import DATASETS_DIR

# Let's check all files
for file_name in DATASETS_DIR.glob("*"):
    if file_name.is_file():
        print(f"\n===== {file_name.name} =====")
        try:
            df = None
            if file_name.suffix == ".csv":
                df = pd.read_csv(file_name, nrows=5, low_memory=False)
            elif file_name.suffix in [".xlsx", ".xls"]:
                df = pd.read_excel(file_name, nrows=5)
            if df is not None:
                print(f"Columns: {list(df.columns)}")
                print(f"Sample:")
                print(df.head(3))
        except Exception as e:
            print(f"Error: {e}")
