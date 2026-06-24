import pandas as pd
import numpy as np
from pathlib import Path
from config import (
    PROJECT_ROOT,
    DATASETS_DIR,
    PROCESSED_DATA_DIR,
    REPORTS_DIR,
)

print("=== Starting debug analysis ===")

dataset_files = list(DATASETS_DIR.glob("*"))
print(f"Found {len(dataset_files)} items in DATASETS_DIR")

dataset_info = []

for file_path in dataset_files:
    print(f"\nProcessing: {file_path.name}")
    if file_path.is_dir():
        print("  Skipping - it's a directory")
        continue
    if "sample_" in file_path.name:
        print("  Skipping - it's a sample file")
        continue

    file_type = file_path.suffix.lower()
    print(f"  File type: {file_type}")

    try:
        df = None
        if file_type in [".csv"]:
            try:
                print("  Trying to read with default encoding...")
                df = pd.read_csv(file_path, low_memory=False)
            except Exception as e:
                print(f"  Error with default encoding: {e}")
                print("  Trying latin-1 encoding...")
                df = pd.read_csv(file_path, encoding="latin-1", low_memory=False)
        elif file_type in [".xlsx", ".xls"]:
            df = pd.read_excel(file_path)

        if df is not None:
            num_rows, num_cols = df.shape
            print(f"  Loaded successfully: {num_rows} rows, {num_cols} cols")
            print(f"  Columns: {list(df.columns)}")
            
            detected_type = "unknown"
            important_cols = []
            
            cols_lower = [str(c).lower() for c in df.columns]
            print(f"  Lowercase columns: {cols_lower}")
            
            if any("state" in c or "ut" in c for c in cols_lower):
                detected_type = "state_level"
                important_cols.append("state")
                print(f"  Detected: state_level")
            if any("district" in c for c in cols_lower):
                detected_type = "district_level"
                important_cols.append("district")
                print(f"  Detected: district_level")
            if any("rape" in c for c in cols_lower):
                detected_type = "crime_against_women"
                important_cols.append("rape_cases")
                print(f"  Detected: crime_against_women")
                
            dataset_info.append({
                "file_name": file_path.name,
                "file_path": str(file_path),
                "file_type": file_type,
                "rows": num_rows,
                "columns": num_cols,
                "detected_dataset_type": detected_type,
                "important_columns": ", ".join(important_cols),
                "usable_for_dashboard": "yes" if detected_type != "unknown" else "needs_review",
                "notes": "",
                "df": df
            })
            print(f"  Added to dataset_info (count now {len(dataset_info)})")
        else:
            print("  No dataframe loaded!")

    except Exception as e:
        print(f"  Error processing file: {e}")

print(f"\n=== Summary ===")
print(f"Total real datasets found: {len(dataset_info)}")
for info in dataset_info:
    print(f"  {info['file_name']}: {info['detected_dataset_type']}")
