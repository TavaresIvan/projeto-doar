<?php

namespace App\Enums;

enum AppointmentStatus: string
{
    case PENDING = 'pending';     // O cidadão criou o pedido e está aguardando no Mural
    case MATCHED = 'matched';     // Um voluntário aceitou o pedido
    case CANCELED = 'canceled';   // O pedido foi cancelado (por qualquer uma das partes)
    case COMPLETED = 'completed'; // Serviço finalizado (libera a avaliação)
    case BOOKED = 'booked'; // Serviço agendado
}
