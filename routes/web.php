<?php

use App\Http\Controllers\AlumniController;
use App\Http\Controllers\CareerController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StatisticsController;
use App\Http\Controllers\SurveyController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ===== Public Routes =====
Route::get('/', function () {
    return Inertia::render('Landing');
})->name('landing');

Route::get('/alumni', [AlumniController::class, 'index'])->name('alumni.index');

// ===== Authenticated Routes =====
Route::middleware(['auth', 'verified'])->group(function () {

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Alumni detail & update
    Route::get('/alumni/{id}', [AlumniController::class, 'show'])->name('alumni.show');
    Route::put('/alumni/{id}', [AlumniController::class, 'update'])->name('alumni.update');

    // Career routes (alumni only)
    Route::middleware('role:alumni')->prefix('careers')->name('careers.')->group(function () {
        Route::get('/', [CareerController::class, 'index'])->name('index');

        Route::post('/jobs', [CareerController::class, 'storeJob'])->name('jobs.store');
        Route::put('/jobs/{id}', [CareerController::class, 'updateJob'])->name('jobs.update');
        Route::delete('/jobs/{id}', [CareerController::class, 'destroyJob'])->name('jobs.destroy');

        Route::post('/studies', [CareerController::class, 'storeStudy'])->name('studies.store');
        Route::put('/studies/{id}', [CareerController::class, 'updateStudy'])->name('studies.update');
        Route::delete('/studies/{id}', [CareerController::class, 'destroyStudy'])->name('studies.destroy');

        Route::post('/trainings', [CareerController::class, 'storeTraining'])->name('trainings.store');
        Route::put('/trainings/{id}', [CareerController::class, 'updateTraining'])->name('trainings.update');
        Route::delete('/trainings/{id}', [CareerController::class, 'destroyTraining'])->name('trainings.destroy');

        Route::post('/internships', [CareerController::class, 'storeInternship'])->name('internships.store');
        Route::put('/internships/{id}', [CareerController::class, 'updateInternship'])->name('internships.update');
        Route::delete('/internships/{id}', [CareerController::class, 'destroyInternship'])->name('internships.destroy');
    });

    // Survey routes
    Route::get('/surveys', [SurveyController::class, 'index'])->name('surveys.index');
    Route::post('/surveys', [SurveyController::class, 'store'])->middleware('role:dosen')->name('surveys.store');
    Route::post('/surveys/{id}/submit', [SurveyController::class, 'submit'])->middleware('role:alumni')->name('surveys.submit');
    Route::get('/surveys/{id}/responses', [SurveyController::class, 'responses'])->middleware('role:dosen')->name('surveys.responses');

    // Statistics
    Route::get('/statistics', [StatisticsController::class, 'index'])->name('statistics.index');

    // Profile (Breeze)
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
