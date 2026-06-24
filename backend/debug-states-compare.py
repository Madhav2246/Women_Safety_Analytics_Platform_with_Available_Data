
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))

from data_loader import get_all_states_comparison
import json

print("Testing get_all_states_comparison()...")
try:
    comparison = get_all_states_comparison()
    print(f"Got {len(comparison)} states!")
    
    # Check each state for JSON serializable issues
    for i, state_data in enumerate(comparison):
        try:
            json.dumps(state_data)
        except Exception as e:
            print(f"ERROR at index {i} ({state_data['state']}): {type(e)} - {e}")
            print(f"State data: {state_data}")
            # Check which field is causing issues
            for key, val in state_data.items():
                try:
                    json.dumps(val)
                except Exception as e2:
                    print(f"  - Key '{key}' is bad: {type(val)} = {val}")
            break

except Exception as e:
    print(f"ERROR: {type(e)} - {e}")
    import traceback
    print(f"\nStack trace: {traceback.format_exc()}")
