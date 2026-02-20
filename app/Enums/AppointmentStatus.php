<?php

namespace App\Enums;

enum AppointmentStatus: string {
    case AVAILABLE = 'available'; // Ativo/Disponível [cite: 459]
    case BOOKED = 'booked';       // Agendado [cite: 406]
    case CANCELED = 'canceled';   // Cancelado
    case COMPLETED = 'completed'; // Serviço concluído (necessário para avaliação) [cite: 361]
}
