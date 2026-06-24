import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from data_loader import (
    get_summary_stats,
    get_trends_data,
    get_states_list,
    get_state_data,
    get_justice_gap_data,
    get_dataset_status
)

print("=== Testing Summary Stats ===")
print(get_summary_stats())

print("\n=== Testing States List ===")
states = get_states_list()
print(f"Total states: {len(states)}")
print(f"Telangana found: {'Telangana' in states}")

print("\n=== Testing Telangana State Data ===")
print(get_state_data("Telangana"))

print("\n=== Testing Justice Gap ===")
print(get_justice_gap_data())

print("\n=== Testing Dataset Status ===")
print(get_dataset_status())
