<?php

namespace App\Enums;

enum ProfileType: string {
    case VOLUNTEER = 'volunteer'; // Ator 001: Beneficente [cite: 236]
    case RECIPIENT = 'recipient'; // Ator 002: Beneficiado [cite: 236]
    case ADMIN = 'admin';         // Ator 003: Administrador [cite: 236]
}
