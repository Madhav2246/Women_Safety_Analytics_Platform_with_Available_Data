
import pandas as pd
from pathlib import Path
from config import DATASETS_DIR

file_path = DATASETS_DIR / "dstrIPC_1.csv"
if file_path.exists():
    df = pd.read_csv(file_path, low_memory=False)
    print("File found!")
    print("Columns:", df.columns.tolist())
    print("\nFirst row sample:")
    print(df.head(1))
    
    # Check for duplicate column names?
    if len(df.columns) != len(set(df.columns)):
        print("\nDuplicate column names!")
