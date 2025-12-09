import re

file_path = r'c:\Users\Sara\Desktop\Projects\anime-actua\app\shows\page.tsx'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Extract the SHOWS array content
start_marker = 'const SHOWS: Show[] = ['
end_marker = '];'
start_index = content.find(start_marker)
end_index = content.rfind(end_marker)

if start_index == -1 or end_index == -1:
    print("Could not find SHOWS array")
    exit(1)

array_content = content[start_index + len(start_marker):end_index]

# Parse the array content manually since it's TSX not pure JSON (though it looks like JSON)
# We will reconstruct the list
import json

# The content inside is basically a list of objects. 
# We can try to regex match each object.
# Pattern to match { ... } blocks. 
# This is a bit fragile with regex, but the format is consistent.
# Let's try to parse it as python objects by some string manipulation
# or just process line by line.

lines = array_content.split('\n')
new_lines = []
current_show = []
in_show = False
skip_show = False
current_tags = []
current_title = ""

shows_kept = 0
shows_removed = 0

processed_shows = []

# Let's use a safer approach: parse the text into a list of dicts if possible, 
# or just iterate and reconstruct.
# Given the strict formatting, we can iterate through the objects.

# We will rebuild the string.
output_lines = []
output_lines.append(content[:start_index + len(start_marker)])

# Regex to find each object
# We'll split by "    }," which is the delimiter between objects
objects = array_content.split('    },')

cleaned_objects = []

for obj_str in objects:
    if not obj_str.strip():
        continue
    
    # Re-add the closing brace if it was removed by split (except for the last one potentially)
    if not obj_str.strip().endswith('}'):
        obj_str += '    }'
    
    # Check for tags
    is_adult = "Ecchi" in obj_str or "Romance" in obj_str or "Harem" in obj_str
    
    if is_adult:
        shows_removed += 1
        continue
        
    # Fix image
    # Extract title for placeholder
    title_match = re.search(r'"title": "(.*?)",', obj_str)
    if title_match:
        title = title_match.group(1)
        # Replace image line
        # Use a reliable placeholder service. Placehold.co is good.
        # Format: https://placehold.co/600x400/1e293b/ef4444?text=Title
        safe_title = title.replace(' ', '+').replace(':', '').replace('?', '')
        new_image = f'https://placehold.co/600x800/1e293b/ef4444?text={safe_title}'
        
        obj_str = re.sub(r'"image": ".*?",', f'"image": "{new_image}",', obj_str)
    
    cleaned_objects.append(obj_str)
    shows_kept += 1

# Join them back
new_array_content = ',\n'.join(cleaned_objects)

# Write back
new_content = content[:start_index + len(start_marker)] + '\n' + new_array_content + '\n' + content[end_index:]

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(new_content)

print(f"Removed {shows_removed} shows. Kept {shows_kept} shows.")
