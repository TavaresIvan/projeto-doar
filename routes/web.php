<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RatingController;
use App\Http\Controllers\BeneficiaryRequestController;
use App\Http\Controllers\VolunteerWallController;
use App\Http\Controllers\ChatController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// 1. Rota Pública
Route::get('/', function () {
    return redirect()->route('login');
});

// 2. Rota pública para check-in via QR Code (Livre de login, mas protegida por criptografia)
Route::get('/checkin/{appointment}', [AppointmentController::class, 'checkin'])
    ->name('appointments.checkin')
    ->middleware('signed');

// 3. Grupo de Rotas Protegidas
Route::middleware('auth')->group(function () {

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Perfil do Usuário
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // ==========================================
    // HISTÓRICO E GESTÃO (AppointmentController)
    // ==========================================
    // Ver os meus pedidos (Seja os que eu pedi ou os que eu peguei para ajudar)
    Route::get('/appointments', [AppointmentController::class, 'index'])->name('appointments.index');

    // Ações de Status de um pedido em andamento
    Route::patch('/appointments/{appointment}/cancel', [AppointmentController::class, 'cancel'])->name('appointments.cancel');
    Route::patch('/appointments/{appointment}/reactivate', [AppointmentController::class, 'reactivate'])->name('appointments.reactivate');
    Route::patch('/appointments/{appointment}/schedule', [AppointmentController::class, 'schedule'])->name('appointments.schedule');

    // Avaliações
    Route::post('/ratings', [RatingController::class, 'store'])->name('ratings.store');
});

// 3. Grupo de Rotas Protegidas e Verificadas (A Nova Arquitetura)
Route::middleware(['auth', 'verified'])->group(function () {

    // ==========================================
    // O LADO DO CIDADÃO (Pedir Ajuda)
    // ==========================================
    // (Opcional) Rota para renderizar o form do React de pedir ajuda
    Route::get('/requests/create', [BeneficiaryRequestController::class, 'create'])->name('requests.create');
    // Salva o pedido e dispara o Job do Governo
    Route::post('/requests', [BeneficiaryRequestController::class, 'store'])->name('requests.store');

    // ==========================================
    // O LADO DO VOLUNTÁRIO (Mural de Oportunidades)
    // ==========================================
    // Ver o mural ordenado pela Inteligência Social
    Route::get('/wall', [VolunteerWallController::class, 'index'])->name('wall.index');
    // Aceitar (Dar Match) em um pedido do mural
    Route::post('/wall/{appointment}/match', [VolunteerWallController::class, 'match'])->name('wall.match');

    // ==========================================
    // CHAT INTERNO (Comunicação Pós-Match)
    // ==========================================
    Route::get('/appointments/{appointment}/chat', [ChatController::class, 'show'])->name('chat.show');
    Route::post('/appointments/{appointment}/chat', [ChatController::class, 'store'])->name('chat.store');
    Route::post('/chat/{appointment}/read', [ChatController::class, 'markAsRead'])->name('chat.read');
});

require __DIR__ . '/auth.php';
