import re
import os

# Path to the source file
source_file = 'data/anime-news.ts'
output_dir = 'data/articles'

# Ensure output directory exists
os.makedirs(output_dir, exist_ok=True)

def parse_articles(content):
    articles = []
    # Regex to capture article objects
    # This is a bit fragile but should work for the structured data we have
    article_regex = re.compile(r"\{\s*id:\s*'(.*?)',\s*slug:\s*'(.*?)',\s*title:\s*'(.*?)',\s*excerpt:\s*'(.*?)',\s*content:\s*`(.*?)`,\s*date:\s*'(.*?)',\s*category:\s*'(.*?)',\s*imageUrl:\s*'(.*?)',\s*keywords:\s*\[(.*?)\]\s*,\s*author:\s*'(.*?)'\s*\}", re.DOTALL)
    
    matches = article_regex.findall(content)
    
    for match in matches:
        article = {
            'id': match[0],
            'slug': match[1],
            'title': match[2].replace("\\'", "'"),
            'excerpt': match[3].replace("\\'", "'"),
            'content': match[4].replace("\\'", "'"), # Content is in backticks, but might have escaped quotes
            'date': match[5],
            'category': match[6],
            'imageUrl': match[7],
            'keywords': [k.strip().strip("'").strip('"') for k in match[8].split(',')],
            'author': match[9]
        }
        articles.append(article)
    
    return articles

def create_markdown_file(article):
    filename = f"{article['slug']}.md"
    filepath = os.path.join(output_dir, filename)
    
    # Format keywords for YAML frontmatter
    keywords_str = "\n".join([f"  - {k}" for k in article['keywords']])
    
    frontmatter = f"""---
id: "{article['id']}"
slug: "{article['slug']}"
title: "{article['title']}"
excerpt: "{article['excerpt']}"
date: "{article['date']}"
category: "{article['category']}"
imageUrl: "{article['imageUrl']}"
author: "{article['author']}"
keywords:
{keywords_str}
---

{article['content']}
"""
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(frontmatter)
    print(f"Created {filename}")

def main():
    try:
        with open(source_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        articles = parse_articles(content)
        print(f"Found {len(articles)} articles.")
        
        for article in articles:
            create_markdown_file(article)
            
        print("Migration complete.")
        
    except FileNotFoundError:
        print(f"Error: {source_file} not found.")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    main()
