<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ServiceController;

// Public routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/login-philsys', [AuthController::class, 'loginWithPhilSys']);
Route::post('/register', [AuthController::class, 'register']);
Route::get('/services', [ServiceController::class, 'services']);
Route::get('/departments', [ServiceController::class, 'departments']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Citizen Routes
    Route::get('/my-requests', [ServiceController::class, 'myRequests']);
    Route::post('/requests', [ServiceController::class, 'submitRequest']);
    Route::post('/requests/{id}/documents', [ServiceController::class, 'uploadDocument']);
    Route::post('/requests/{id}/payment', [ServiceController::class, 'createPayment']);
    Route::put('/requests/{id}/cancel', [ServiceController::class, 'cancelRequest']);

    // Staff Routes
    Route::get('/admin/requests', [ServiceController::class, 'adminRequests']);
    Route::put('/admin/requests/{id}/status', [ServiceController::class, 'updateRequestStatus']);
    Route::put('/admin/documents/{docId}/verify', [ServiceController::class, 'verifyDocument']);
    Route::get('/admin/requests/{id}/fee-assessment', [ServiceController::class, 'feeAssessment']);

    // IT Admin Routes
    Route::get('/admin/stats', [ServiceController::class, 'systemStats']);
    Route::get('/admin/users', [ServiceController::class, 'allUsers']);
    Route::put('/admin/users/{id}/role', [ServiceController::class, 'updateUserRole']);
});
