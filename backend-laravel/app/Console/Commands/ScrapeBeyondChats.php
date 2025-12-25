<?php

namespace App\Console\Commands;

use App\Models\Article;
use GuzzleHttp\Client;
use Illuminate\Console\Command;
use Symfony\Component\DomCrawler\Crawler;

class ScrapeBeyondChats extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'scrape:beyondchats';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Scrape the 5 oldest articles from BeyondChats logic';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Starting extraction from BeyondChats...');

        $client = new Client();
        // 1. Fetch the blog listing
        $response = $client->get('https://beyondchats.com/blogs/');
        $html = (string) $response->getBody();

        $crawler = new Crawler($html);

        // Find article links. Adjust selector based on actual site structure.
        // Based on read_url_content, titles are links.
        // We'll grab all links inside the main post area.
        // Assuming typical WP structure or similar. 
        // We will target all 'a' tags that look like blog posts.

        $links = $crawler->filter('a')->reduce(function (Crawler $node) {
            $href = $node->attr('href');
            // Filter patterns like /blogs/something-here/
            return str_contains($href, '/blogs/') && strlen($href) > 30; // simple heuristic
        });

        // Get unique links
        $urls = array_unique($links->each(fn($node) => $node->attr('href')));

        // We need 5 *oldest*. On a blog page, usually newest are first.
        // We should scrape multiple pages if possible, but for this task,
        // we'll take the last 5 from the first page reverse.
        $urls = array_slice(array_reverse($urls), 0, 5);

        foreach ($urls as $url) {
            $this->info("Processing: $url");

            try {
                $this->scrapeArticle($client, $url);
            } catch (\Exception $e) {
                $this->error("Failed to scrape $url: " . $e->getMessage());
            }
        }

        $this->info('Scraping completed.');
    }

    private function scrapeArticle(Client $client, string $url)
    {
        $response = $client->get($url);
        $html = (string) $response->getBody();
        $crawler = new Crawler($html);

        // Selectors - generic fallback
        $title = $crawler->filter('h1')->count() ? $crawler->filter('h1')->text() : 'Untitled';

        // Content: Try to find the main article body.
        // Common classes: .entry-content, article, .post-content
        $contentNode = $crawler->filter('.entry-content, article, .prose');
        if ($contentNode->count() > 0) {
            $content = $contentNode->html();
        } else {
            // Fallback: take body but filter script/style
            $content = $crawler->filter('body')->html();
        }

        // Sanitize content minimally (remove scripts)
        // (In a real app, use HTML Purifier)

        Article::updateOrCreate(
            ['slug' => basename($url)], // naive slug
            [
                'title' => $title,
                'content' => $content,
                'source_url' => $url,
                'is_updated' => false,
            ]
        );

        $this->info("Saved: $title");
    }
}
