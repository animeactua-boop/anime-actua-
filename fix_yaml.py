import os
import re

articles_dir = 'data/articles'

def fix_yaml_quotes(content):
    lines = content.split('\n')
    new_lines = []
    in_frontmatter = False
    frontmatter_count = 0
    
    for line in lines:
        if line.strip() == '---':
            frontmatter_count += 1
            in_frontmatter = (frontmatter_count == 1)
            new_lines.append(line)
            continue
            
        if in_frontmatter and line.startswith('excerpt:'):
            parts = line.split('excerpt:', 1)
            if len(parts) == 2:
                value = parts[1].strip()
                # Clean up existing quotes
                clean_value = value
                if clean_value.startswith('"') and clean_value.endswith('"'):
                    clean_value = clean_value[1:-1]
                elif clean_value.startswith("'") and clean_value.endswith("'"):
                    clean_value = clean_value[1:-1]
                
                # Unescape double quotes
                clean_value = clean_value.replace('\\"', '"')
                
                # Escape single quotes
                clean_value = clean_value.replace("'", "''") # YAML escapes single quote with another single quote
                
                # Wrap in single quotes
                new_line = f"excerpt: '{clean_value}'"
                new_lines.append(new_line)
                print(f"Fixed: {line.strip()} -> {new_line.strip()}")
            else:
                new_lines.append(line)
        else:
            new_lines.append(line)
            
    return '\n'.join(new_lines)

for filename in os.listdir(articles_dir):
    if filename.endswith('.md'):
        filepath = os.path.join(articles_dir, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
            
        new_content = fix_yaml_quotes(content)
        
        if new_content != content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated {filename}")

print("Finished fixing YAML quotes.")
