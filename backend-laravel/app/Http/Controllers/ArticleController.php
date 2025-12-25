<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Article::query();

        if ($request->has('is_updated')) {
            $query->where('is_updated', filter_var($request->is_updated, FILTER_VALIDATE_BOOLEAN));
        }

        // Return latest first
        return response()->json($query->orderBy('created_at', 'desc')->get());
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json(['message' => 'Not found'], 404);
        }

        return response()->json($article);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $article = Article::find($id);

        if (!$article) {
            return response()->json(['message' => 'Not found'], 404);
        }

        $validated = $request->validate([
            'content' => 'sometimes|string',
            'is_updated' => 'sometimes|boolean',
            'title' => 'sometimes|string'
        ]);

        $article->update($validated);

        return response()->json($article);
    }
}
