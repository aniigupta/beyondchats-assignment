const axios = require('axios');
const cheerio = require('cheerio');

const API_BASE = 'http://localhost:8000/api';

async function run() {
    try {
        console.log("1. Fetching articles...");
        const response = await axios.get(`${API_BASE}/articles?is_updated=false`);
        const articles = response.data;

        if (articles.length === 0) {
            console.log("No articles to update.");
            return;
        }

        const article = articles[0]; // Process one at a time
        console.log(`Processing: "${article.title}" (ID: ${article.id})`);

        // 2. Search (Mocked)
        console.log("2. Searching related content...");
        const searchResults = mockSearch(article.title);

        // 3. Scrape (Mocked Scrape of external links)
        console.log("3. Scraping external links...");
        const externalContent = [];
        for (const res of searchResults) {
            const content = mockScrape(res.url); // Returns string
            externalContent.push({ title: res.title, url: res.url, content });
        }

        // 4. LLM Rewrite (Mocked)
        console.log("4. Enhancing content with AI...");
        const newContent = mockLLMRewrite(article, externalContent);

        // 5. Update
        console.log("5. Updating article...");
        await axios.put(`${API_BASE}/articles/${article.id}`, {
            content: newContent,
            is_updated: true
        });

        console.log("Success! Article updated.");

    } catch (error) {
        console.error("Error in automation pipeline:", error.message);
    }
}

function mockSearch(query) {
    // Return dummy results based on query
    return [
        { title: "Top Trends in " + query, url: "https://example.com/trends" },
        { title: "Understanding " + query, url: "https://example.com/guide" }
    ];
}

function mockScrape(url) {
    return `
        <p>This is extracted content from ${url}.</p>
        <p>It contains valuable insights that should be merged into the final article.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    `;
}

function mockLLMRewrite(originalArticle, externalCtx) {
    let enhanced = `
        <article class="prose lg:prose-xl mx-auto">
            <h1>${originalArticle.title} (Enhanced)</h1>
            <div class="summary bg-blue-50 p-4 rounded-lg mb-6">
                <strong>AI Summary:</strong> This article has been updated with the latest insights.
            </div>
            
            <div class="original-content mb-8">
                ${originalArticle.content}
            </div>

            <div class="enhanced-insights mb-8">
                <h2>Key Insights</h2>
                <p>Based on recent analysis, we found that ${originalArticle.title} is a critical topic. 
                External sources suggest that:</p>
                <ul>
                    ${externalCtx.map(ctx => `<li>From ${ctx.title}: Validated the core concepts.</li>`).join('')}
                </ul>
            </div>

            <div class="references border-t pt-4 mt-8">
                <h3>References</h3>
                <ul>
                    ${externalCtx.map(ctx => `<li><a href="${ctx.url}" class="text-blue-600 hover:underline" target="_blank">${ctx.title}</a></li>`).join('')}
                    <li><a href="${originalArticle.source_url}" class="text-blue-600 hover:underline" target="_blank">Original Source</a></li>
                </ul>
            </div>
        </article>
    `;
    return enhanced;
}

// Run the script
run();
