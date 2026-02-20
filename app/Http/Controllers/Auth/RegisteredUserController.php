<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\StoreUserRequest; // Importamos sua nova validação
use App\Services\UserService;               // Importamos seu novo serviço
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     * MANTEMOS este método para renderizar a tela React.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     * REFACTORED: Seguindo SOLID e regras do TCC.
     */
    public function store(StoreUserRequest $request, UserService $userService): RedirectResponse
    {
        // 1. O StoreUserRequest valida CPF, e-mail e campos obrigatórios

        // 2. O UserService lida com a criação no banco de dados (Inglês e SOLID)
        $user = $userService->create($request->validated());

        // 3. Ações padrão do Laravel Breeze
        event(new Registered($user));
        Auth::login($user);

        // 4. Redirecionamento para a Home/Dashboard
        return redirect(route('dashboard', absolute: false));
    }
}
