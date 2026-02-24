<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;
use App\Http\Controllers\BookIssueController;

Route::apiResource('books', BookController::class);
Route::post('books/bulk-sync', [BookController::class, 'bulkSync']);
Route::post('books/register', [BookController::class, 'store']);
Route::post('issue', [BookIssueController::class, 'issue']);
Route::get('index', [BookIssueController::class, 'index']);
?>