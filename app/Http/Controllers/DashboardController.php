<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Enums\AppointmentStatus;
use App\Enums\ProfileType;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = auth()->user();
        $userId = $user->id;

        $stats = [
            'total_agendas'  => \App\Models\Appointment::where('volunteer_id', $userId)->count(),
            'total_booked'   => \App\Models\Appointment::where('recipient_id', $userId)
                ->where('status', \App\Enums\AppointmentStatus::BOOKED->value)
                ->count(),

            // Novas Métricas de Impacto
            'impact_hours'   => \App\Models\Appointment::where('volunteer_id', $userId)
                ->where('status', \App\Enums\AppointmentStatus::COMPLETED->value)
                ->count(), // Cada agendamento concluído = 1h de impacto

            'people_helped'  => \App\Models\Appointment::where('volunteer_id', $userId)
                ->whereNotNull('recipient_id')
                ->distinct('recipient_id')
                ->count('recipient_id'),

            'next_event'     => \App\Models\Appointment::with(['address', 'volunteer', 'recipient'])
                ->where(function ($q) use ($userId) {
                    $q->where('volunteer_id', $userId)->orWhere('recipient_id', $userId);
                })
                ->where('status', \App\Enums\AppointmentStatus::BOOKED->value)
                ->where('service_date', '>=', now()->toDateString())
                ->orderBy('service_date', 'asc')
                ->first(),
        ];

        return Inertia::render('Dashboard', [
            'stats' => $stats
        ]);
    }
}
