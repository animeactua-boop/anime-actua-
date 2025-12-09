import re
import os

source_file = 'data/articles/best-slice-of-life-anime.md'
output_dir = 'data/articles'

def extract_articles(content):
    # The file contains JS objects like { id: '...', ... }, { ... }
    # We can use regex to find each object block
    # This is a bit hacky but should work for the specific format we saw
    
    # Split by "id: 'news-" to find start of each article
    # We need to be careful not to split inside content
    
    # Actually, let's try to match the pattern:
    # {
    #    id: '...',
    #    ...
    # }
    
    # Since the content is inside backticks `...`, we can find those blocks
    
    articles = []
    
    # Regex to find id, slug, title, excerpt, content, etc.
    # We'll iterate through the file content manually to be safer
    
    current_article = {}
    lines = content.split('\n')
    
    buffer = ""
    in_content = False
    
    for line in lines:
        line = line.strip()
        
        if line.startswith("id: '"):
            # Start of new article (mostly)
            if current_article:
                articles.append(current_article)
                current_article = {}
            current_article['id'] = line.split("'")[1]
            
        elif line.startswith("slug: '"):
            current_article['slug'] = line.split("'")[1]
            
        elif line.startswith("title: '"):
            current_article['title'] = line.split("'")[1]
            
        elif line.startswith("excerpt: '"):
            # Excerpt might be multiline or have weird quotes
            # In the file we saw: excerpt: '"Relaxing... '','
            # We'll just take the string inside the first and last quote
            # But the line in the file was messy.
            # Let's just grab everything after excerpt: ' and clean it up
            raw_excerpt = line[9:]
            if raw_excerpt.endswith("',"):
                raw_excerpt = raw_excerpt[:-2]
            if raw_excerpt.startswith("'"):
                raw_excerpt = raw_excerpt[1:]
            if raw_excerpt.endswith("'"):
                raw_excerpt = raw_excerpt[:-1]
            # Remove double quotes if they wrap the whole thing
            if raw_excerpt.startswith('"') and raw_excerpt.endswith('"'):
                raw_excerpt = raw_excerpt[1:-1]
            current_article['excerpt'] = raw_excerpt
            
        elif line.startswith("content: `"):
            in_content = True
            buffer = line[10:] # Skip "content: `"
            if buffer.startswith('`'): buffer = buffer[1:]
            
        elif in_content:
            if line.endswith("`,"):
                in_content = False
                buffer += "\n" + line[:-2] # Remove `
                current_article['content'] = buffer
                buffer = ""
            else:
                buffer += "\n" + line
                
        elif line.startswith("date: '"):
            current_article['date'] = line.split("'")[1]
            
        elif line.startswith("category: '"):
            current_article['category'] = line.split("'")[1]
            
        elif line.startswith("imageUrl: '"):
            current_article['imageUrl'] = line.split("'")[1]
            
        elif line.startswith("author: '"):
            current_article['author'] = line.split("'")[1]
            
        # Keywords are in an array ['a', 'b']
        elif line.startswith("keywords: ["):
            # Extract list items
            raw_keywords = line[11:-2] # Remove keywords: [ and ],
            # Split by ',' and clean quotes
            keywords = [k.strip().replace("'", "") for k in raw_keywords.split(',')]
            current_article['keywords'] = keywords

    # Add the last one
    if current_article:
        articles.append(current_article)
        
    return articles

def save_article(article):
    if 'slug' not in article or 'content' not in article:
        print(f"Skipping incomplete article: {article.get('slug', 'unknown')}")
        return

    filename = f"{article['slug']}.md"
    filepath = os.path.join(output_dir, filename)
    
    # Format frontmatter
    frontmatter = "---\n"
    frontmatter += f"id: \"{article.get('id', '')}\"\n"
    frontmatter += f"slug: \"{article.get('slug', '')}\"\n"
    frontmatter += f"title: \"{article.get('title', '')}\"\n"
    # Escape quotes in excerpt
    excerpt = article.get('excerpt', '').replace('"', '\\"')
    frontmatter += f"excerpt: \"{excerpt}\"\n"
    frontmatter += f"date: \"{article.get('date', '')}\"\n"
    frontmatter += f"category: \"{article.get('category', '')}\"\n"
    frontmatter += f"imageUrl: \"{article.get('imageUrl', '')}\"\n"
    frontmatter += f"author: \"{article.get('author', '')}\"\n"
    frontmatter += "keywords:\n"
    for k in article.get('keywords', []):
        frontmatter += f"  - {k}\n"
    frontmatter += "---\n\n"
    
    content = article['content']
    # Clean up content (remove leading backticks if any remained)
    if content.startswith('`'): content = content[1:]
    if content.endswith('`'): content = content[:-1]
    
    full_content = frontmatter + content
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(full_content)
    print(f"Saved {filename}")

# Read the malformed file
with open(source_file, 'r', encoding='utf-8') as f:
    content = f.read()

articles = extract_articles(content)
print(f"Found {len(articles)} articles.")

for article in articles:
    save_article(article)
