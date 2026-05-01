<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Enums\AppointmentStatus;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class VolunteerWallController extends Controller
{
    /**
     * Lista os pedidos para o Mural
     */
    public function index(Request $request)
    {
        $appointments = Appointment::with(['category', 'recipient', 'address'])
            ->where('status', AppointmentStatus::PENDING)
            ->orderBy('urgency_level', 'asc') // Aqui entraria a lógica da sua "fórmula" de prioridade
            ->get();

        // Renderiza a tela React do Mural passando os pedidos como "props"
        return Inertia::render('Wall/Index', [
            'appointments' => $appointments
        ]);
    }

    /**
     * Ação do voluntário de aceitar um pedido
     */
    public function match(Request $request, Appointment $appointment)
    {
        // Trava de segurança: só pode aceitar se estiver pendente
        if ($appointment->status !== AppointmentStatus::PENDING) {
            return response()->json(['error' => 'Este pedido já foi atendido por outro voluntário.'], 400);
        }

        // O Voluntário logado assume o card
        $appointment->update([
            'volunteer_id' => Auth::id(),
            'status' => AppointmentStatus::MATCHED,
        ]);

        return redirect()->route('wall.index')
            ->with('message', 'Match realizado com sucesso! Você já pode combinar os detalhes com a pessoa.');
    }
}
