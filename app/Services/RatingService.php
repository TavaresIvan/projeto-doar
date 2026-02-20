<?php

namespace App\Services;

use App\Models\Rating;
use App\Models\Appointment;
use App\Enums\AppointmentStatus;

class RatingService
{
    public function createRating(array $data): \App\Models\Rating
    {
        $rating = \App\Models\Rating::create($data);

        // O status passa a ser COMPLETED, mas a lógica do botão no React
        // agora vai considerar se o usuário já avaliou ou não.
        $appointment = \App\Models\Appointment::find($data['appointment_id']);
        if ($appointment->status !== \App\Enums\AppointmentStatus::COMPLETED->value) {
            $appointment->update(['status' => \App\Enums\AppointmentStatus::COMPLETED->value]);
        }

        return $rating;
    }
}
