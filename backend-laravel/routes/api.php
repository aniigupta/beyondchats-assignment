<?php

use App\Http\Controllers\ArticleController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{id}', [ArticleController::class, 'show']);
Route::put('/articles/{id}', [ArticleController::class, 'update']);
// POST and DELETE if needed
Route::post('/articles', [ArticleController::class, 'store']); // Optional
Route::delete('/articles/{id}', [ArticleController::class, 'destroy']); // Optional
