const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 8000;

app.use(cors());
app.use(bodyParser.json());

// Connect to SQLite DB in backend-laravel
const dbPath = path.resolve(__dirname, '../backend-laravel/database/database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + dbPath, err);
    } else {
        console.log('Connected to SQLite database.');
        initDB();
    }
});

function initDB() {
    db.run(`CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        slug TEXT UNIQUE,
        content TEXT,
        source_url TEXT,
        is_updated BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log('Table articles ready.');
            seedDB(); // Auto-seed on start for convenience
        }
    });
}

function seedDB() {
    db.get("SELECT count(*) as count FROM articles", (err, row) => {
        if (row && row.count === 0) {
            console.log("Seeding database...");
            const stmt = db.prepare("INSERT INTO articles (title, slug, content, source_url, is_updated) VALUES (?, ?, ?, ?, 0)");
            
            const articles = [
                {
                    title: "Choosing the right AI chatbot : A Guide",
                    slug: "choosing-the-right-ai-chatbot",
                    content: "<p>This is a placeholder for the article content about choosing chatbots.</p>",
                    url: "https://beyondchats.com/blogs/choosing-the-right-ai-chatbot-a-guide/"
                },
                {
                    title: "Google Ads: Are you wasting your money on clicks?",
                    slug: "google-ads-wasting-money",
                    content: "<p>This is a placeholder for Google Ads article.</p>",
                    url: "https://beyondchats.com/blogs/google-ads-are-you-wasting-your-money-on-clicks/"
                },
                {
                    title: "Should you trust AI in healthcare?",
                    slug: "trust-ai-healthcare",
                    content: "<p>This is a placeholder for AI in Healthcare article.</p>",
                    url: "https://beyondchats.com/blogs/should-you-trust-ai-in-healthcare/"
                },
                 {
                    title: "Why we are building yet another AI Chatbot",
                    slug: "building-another-chatbot",
                    content: "<p>Placeholder content for building chatbots.</p>",
                    url: "https://beyondchats.com/blogs/why-we-are-building-yet-another-ai-chatbot/"
                },
                {
                    title: "Will AI Understand the Complexities of Patient Care?",
                    slug: "ai-patient-care",
                    content: "<p>Placeholder content for Patient Care.</p>",
                    url: "https://beyondchats.com/blogs/will-ai-understand-the-complexities-of-patient-care/"
                }
            ];

            articles.forEach(a => {
                stmt.run(a.title, a.slug, a.content, a.url);
            });
            stmt.finalize();
            console.log("Seeding complete.");
        }
    });
}

// API Routes
app.get('/api/articles', (req, res) => {
    let sql = "SELECT * FROM articles";
    const params = [];
    if (req.query.is_updated) {
        sql += " WHERE is_updated = ?";
        params.push(req.query.is_updated === 'true' ? 1 : 0);
    }
    sql += " ORDER BY created_at DESC";
    
    db.all(sql, params, (err, rows) => {
        if (err) {
            res.status(400).json({"error":err.message});
            return;
        }
        res.json(rows);
    });
});

app.get('/api/articles/:id', (req, res) => {
    const sql = "SELECT * FROM articles WHERE id = ?";
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            res.status(400).json({"error":err.message});
            return;
        }
        res.json(row);
    });
});

app.put('/api/articles/:id', (req, res) => {
    const data = {
        content: req.body.content,
        is_updated: req.body.is_updated ? 1 : 0
    };
    const sql = `UPDATE articles SET 
                 content = COALESCE(?, content), 
                 is_updated = COALESCE(?, is_updated),
                 updated_at = CURRENT_TIMESTAMP
                 WHERE id = ?`;
                 
    db.run(sql, [data.content, data.is_updated, req.params.id], function(err) {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({
            message: "success",
            data: data,
            changes: this.changes
        });
    });
});

app.listen(port, () => {
    console.log(`Mock Server running at http://localhost:${port}`);
});
