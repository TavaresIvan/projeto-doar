<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Events\MessageSent;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class ChatController extends Controller
{
    public function show(Appointment $appointment)
    {
        // Trava de segurança: Apenas o cidadão que pediu ou o voluntário que aceitou podem ver o chat
        if (Auth::id() !== $appointment->recipient_id && Auth::id() !== $appointment->volunteer_id) {
            abort(403, 'Acesso não autorizado a este chat.');
        }

        $appointment->messages()
            ->whereNull('read_at')
            ->where('user_id', '!=', Auth::id())
            ->update(['read_at' => now()]);

        // Carrega as mensagens ordenadas da mais antiga para a mais nova
        $messages = $appointment->messages()->with('user:id,name')->orderBy('created_at', 'asc')->get();

        // Carrega dados do agendamento para o cabeçalho e resumo lateral do chat
        $appointment->load([
            'recipient:id,name',
            'volunteer:id,name',
            'address',
            'category:id,name',
        ]);

        return Inertia::render('Chat/Show', [
            'appointment' => $appointment,
            'messages' => $messages,
        ]);
    }

    public function store(Request $request, Appointment $appointment)
    {
        if (Auth::id() !== $appointment->recipient_id && Auth::id() !== $appointment->volunteer_id) {
            abort(403);
        }

        $validated = $request->validate([
            'content' => 'required|string|max:1000',
        ]);

        $message = Message::create([
            'appointment_id' => $appointment->id,
            'user_id' => Auth::id(),
            'content' => $validated['content'],
        ]);

        // DISPARA O EVENTO PARA O WEBSOCKET (resiliente caso o Reverb esteja offline)
        try {
            broadcast(new MessageSent($message));
        } catch (\Throwable $e) {
            Log::warning('Reverb offline ao transmitir mensagem: ' . $e->getMessage());
        }

        return back();
    }

    // NOVO MÉTODO PARA MARCAR COMO LIDA VIA AJAX/AXIOS
    public function markAsRead(Appointment $appointment)
    {
        // Proteção de segurança
        if (Auth::id() !== $appointment->recipient_id && Auth::id() !== $appointment->volunteer_id) {
            abort(403);
        }

        // Atualiza as mensagens não lidas enviadas pelo OUTRO usuário
        $appointment->messages()
            ->whereNull('read_at')
            ->where('user_id', '!=', Auth::id())
            ->update(['read_at' => now()]);

        return response()->json(['status' => 'ok']);
    }
}
