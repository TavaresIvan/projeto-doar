<?php

use Illuminate\Support\Facades\Broadcast;
use App\Models\Appointment;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});


Broadcast::channel('chat.{appointmentId}', function ($user, $appointmentId) {
    $appointment = Appointment::find($appointmentId);

    if (!$appointment) return false;

    // Só permite a conexão no WebSocket se o usuário logado for o dono ou o voluntário do pedido
    return $user->id === $appointment->recipient_id || $user->id === $appointment->volunteer_id;
});
