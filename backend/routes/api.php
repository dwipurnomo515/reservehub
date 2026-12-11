<?php
use App\Http\Controllers\Api\V1\HealthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;

Route::prefix('v1')->group(function () {

    Route::get('/health', HealthController::class)
        ->name('health')
        ->withoutMiddleware(EnsureFrontendRequestsAreStateful::class);

    Route::get('/user', fn (Request $request) => $request->user())
        ->middleware('auth:sanctum');
});