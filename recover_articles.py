import re

file_path = r"c:/Users/Sara/Desktop/Projects/anime-actua/.next/server/app/blog/page.js"
output_path = r"c:/Users/Sara/Desktop/Projects/anime-actua/data/articles_recovered.ts"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Look for the module definition
# It looks like: /***/ "(rsc)/./data/articles.ts":
# Followed by: /***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {
# eval("...");

pattern = r'/\*\*\*/ "\(rsc\)/./data/articles.ts":\s*\n\s*/\*\*\*/ \(\(__unused_webpack_module, __webpack_exports__, __webpack_require__\) => \{\s*\n\s*"use strict";\s*\n\s*eval\((.*)\);'

# The eval content is a string literal. We need to extract it.
# Since it might be complex to match with regex due to escaping, let's find the start position.

start_marker = '/***/ "(rsc)/./data/articles.ts":'
start_pos = content.find(start_marker)

if start_pos == -1:
    print("Could not find module start")
    exit(1)

# Find the eval start
eval_start_marker = 'eval("'
eval_pos = content.find(eval_start_marker, start_pos)

if eval_pos == -1:
    print("Could not find eval start")
    exit(1)

# Extract the string inside eval("...")
# It ends with ");
# But the string itself might contain ");" so we need to be careful.
# However, usually it's `eval("...code...");`
# The string is JSON encoded (escaped quotes etc).

# Let's try to find the end of the eval call.
# It should be the last `);` before the next module or end of file?
# Actually, the eval string is a JS string literal. It ends with `");` usually.
# Let's just take a large chunk and try to parse the string.

chunk = content[eval_pos + 5:] # Skip `eval("`

# We need to find the closing `");`
# Since the content is code, it might have `");` inside strings.
# But this is a build artifact, so it's likely standard format.
# Let's assume the string ends at the next `");\n` or `");` followed by `/***/`.

end_pos = chunk.find('");')
if end_pos == -1:
    print("Could not find eval end")
    exit(1)

# Wait, if the code has `");` inside, this will fail.
# But `eval` argument is a string. So it must be escaped.
# The closing quote is unescaped.
# We can walk through the string and handle escapes.

extracted_code_escaped = ""
i = 0
while i < len(chunk):
    if chunk[i] == '"' and chunk[i+1:i+3] == ');':
        # Potential end
        # Check if quote is escaped
        escapes = 0
        j = i - 1
        while j >= 0 and chunk[j] == '\\':
            escapes += 1
            j -= 1
        if escapes % 2 == 0:
            # Even number of backslashes means quote is NOT escaped
            extracted_code_escaped = chunk[:i]
            break
    i += 1

if not extracted_code_escaped:
    print("Could not parse eval string")
    exit(1)

# Unescape the string
# It's a JS string literal.
# We can use python's unicode_escape but it might not be 100% compatible with JS.
# But mostly it should be fine.
# Actually, it's better to treat it as a raw string and replace `\n` with newline, `\"` with `"`, etc.

decoded_code = extracted_code_escaped.encode('utf-8').decode('unicode_escape')

# Now we have the code. It should contain `const articles = [...]`.
# We want to extract that part.

articles_start = decoded_code.find("const articles = [")
if articles_start == -1:
    # Try export const articles
    articles_start = decoded_code.find("export const articles = [")
    if articles_start == -1:
        print("Could not find articles array in code")
        # Write the whole code for debugging
        with open("debug_code.js", "w", encoding="utf-8") as f:
            f.write(decoded_code)
        exit(1)

# We want the whole file content basically, or just the articles.
# The file `articles.ts` likely imports/exports other things?
# The original file had `export interface Article ...` and `export const articles ...`.
# The recovered code should have that.

# Let's just write the recovered code to the output file.
# But we need to clean it up. The eval'd code might have webpack boilerplate.
# `__webpack_require__.r(__webpack_exports__); ...`

# We can just strip the webpack stuff if we want, or just keep the relevant parts.
# The user wants `articles.ts`.
# Let's try to extract everything from `export interface Article` (if present) or just the articles.

# The original file started with imports or interface.
# Let's write the whole decoded code to a file and then I can inspect/fix it.

with open(output_path, 'w', encoding='utf-8') as f:
    f.write(decoded_code)

print(f"Recovered code written to {output_path}")
