<?php

namespace App\Services;

use App\Models\Appointment;
use App\Enums\AppointmentStatus;
use Illuminate\Support\Facades\Auth;
use Illuminate\Database\Eloquent\Collection;

class AppointmentService
{
    public function create(array $data): Appointment
    {
        return Appointment::create([
            'volunteer_id' => Auth::id(), // O usuário logado é o beneficente [cite: 236]
            'service_name' => $data['service_name'],
            'service_date' => $data['service_date'],
            'service_time' => $data['service_time'],
            'address_id'   => $data['address_id'],
            'status'       => AppointmentStatus::AVAILABLE->value, // Status inicial: Aberto/Ativo [cite: 452, 459]
        ]);
    }

    public function delete(Appointment $appointment): bool
    {
        return $appointment->delete();
    }

    /**
     * Lista serviços disponíveis para busca (RN008 e RN010)
     */
    public function getAvailableServices(?string $searchTerm = null): Collection
    {
        $query = Appointment::with(['volunteer', 'address'])
            ->where('status', AppointmentStatus::AVAILABLE->value) // RN010: Só disponíveis
            ->where('service_date', '>=', now()->toDateString()); // Apenas datas futuras

        if ($searchTerm) {
            $query->where('service_name', 'ilike', "%{$searchTerm}%"); // RN008: Busca por nome
        }

        return $query->get();
    }

    /**
     * Realiza o agendamento (UC005)
     */
    public function book(Appointment $appointment): bool
    {
        // RN010: Altera status e vincula o beneficiado logado
        return $appointment->update([
            'recipient_id' => Auth::id(),
            'status' => AppointmentStatus::BOOKED->value
        ]);
    }

    /**
     * Busca todas as agendas vinculadas ao usuário logado (como doador ou recebedor).
     */
    public function getUserAppointments(): \Illuminate\Database\Eloquent\Collection
    {
        $userId = auth()->id();

        return Appointment::with(['volunteer', 'recipient', 'address', 'ratings']) // Carregamos as avaliações
            ->where('volunteer_id', $userId)
            ->orWhere('recipient_id', $userId)
            ->withCount(['messages as unread_messages_count' => function ($query) use ($userId) {
                $query->whereNull('read_at')
                    ->where('user_id', '!=', $userId);
            }])
            ->orderBy('service_date', 'desc')
            ->get()
            ->map(function ($appointment) use ($userId) {
                // Adicionamos um campo temporário para o React saber se este usuário já avaliou
                $appointment->user_has_rated = $appointment->ratings
                    ->where('evaluator_id', $userId)
                    ->isNotEmpty();
                return $appointment;
            });
    }

    /**
     * UC006: Cancelar serviço (RN015/RN016)
     */
    public function cancel(Appointment $appointment): bool
    {
        // Seguindo SOLID, apenas alteramos o status para manter o histórico
        return $appointment->update([
            'status' => \App\Enums\AppointmentStatus::CANCELED->value
        ]);
    }

    /**
     * Reativar um serviço cancelado, tornando-o disponível novamente.
     */
    public function reactivate(Appointment $appointment): bool
    {
        return $appointment->update([
            'status' => \App\Enums\AppointmentStatus::AVAILABLE->value,
            'recipient_id' => null // Remove o beneficiado anterior, se houver
        ]);
    }
}
