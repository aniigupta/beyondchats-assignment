# System Architecture

```mermaid
graph TD
    User[User] -->|Views| React[React Frontend]
    React -->|Fetches Articles| Laravel[Laravel Backend API]
    
    subgraph Backend Ecosystem
        Laravel -->|Stores/Retrieves| DB[(SQLite Database)]
        Laravel -->|Scrapes| Source[BeyondChats Blog]
    end
    
    subgraph Automation Pipeline
        Node[Node.js Automation] -->|Polls for New Articles| Laravel
        Node -->|1. Search Context| Search[Google/DuckDuckGo]
        Node -->|2. Scrape Context| ExtArticles[External Articles]
        Node -->|3. Enhance Content| LLM[LLM Service / Mock]
        Node -->|4. Update Article| Laravel
    end
    
    Search -.-> ExtArticles
```
