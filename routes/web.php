<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RatingController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// 1. Rota Pública (Acesso para todos)
Route::get('/', function () {
    return Inertia::render('Welcome');
});

// 2. Grupo de Rotas Protegidas (Apenas usuários logados)
Route::middleware('auth')->group(function () {

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Perfil do Usuário (UC001)
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Gestão de Agendas (UC003 / UC006)
    Route::get('/appointments', [AppointmentController::class, 'index'])->name('appointments.index');
    Route::get('/appointments/create', [AppointmentController::class, 'create'])->name('appointments.create');
    Route::post('/appointments', [AppointmentController::class, 'store'])->name('appointments.store');

    // Ações de Status (PATCH pois apenas editam o campo 'status')
    Route::patch('/appointments/{appointment}/cancel', [AppointmentController::class, 'cancel'])->name('appointments.cancel');
    Route::patch('/appointments/{appointment}/reactivate', [AppointmentController::class, 'reactivate'])->name('appointments.reactivate');

    // Busca e Reserva (UC005)
    Route::get('/search', [AppointmentController::class, 'search'])->name('appointments.search');
    Route::patch('/appointments/{appointment}/book', [AppointmentController::class, 'book'])->name('appointments.book');

    // Avaliações (UC004) - POST pois cria um novo registro na tabela ratings
    Route::post('/ratings', [RatingController::class, 'store'])->name('ratings.store');
});

require __DIR__ . '/auth.php';
