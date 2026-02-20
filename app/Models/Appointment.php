<?php

namespace App\Models;

use App\Enums\AppointmentStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Appointment extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Atributos que podem ser preenchidos via requisição (Mass Assignment).
     */
    protected $fillable = [
        'volunteer_id',
        'recipient_id',
        'address_id',
        'service_name',
        'service_date',
        'service_time',
        'status',
    ];

    /**
     * Atributos que devem ser ocultados em arrays/JSON.
     */
    protected $hidden = [
        'created_at',
        'updated_at',
        'deleted_at',
    ];

    /**
     * Conversão de tipos de dados (Casting).
     */
    protected $casts = [
        'service_date' => 'date',
        'status' => AppointmentStatus::class,
    ];

    /**
     * Relacionamento: O serviço pertence a um Voluntário (Beneficente).
     */
    public function volunteer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'volunteer_id');
    }

    /**
     * Relacionamento: O serviço pode pertencer a um Beneficiado.
     */
    public function recipient(): BelongsTo
    {
        return $this->belongsTo(User::class, 'recipient_id');
    }

    /**
     * Relacionamento: O serviço possui um endereço (Local).
     */
    public function address(): BelongsTo
    {
        return $this->belongsTo(Address::class);
    }

    /**
     * Relacionamento: Um agendamento pode ter várias avaliações (uma de cada participante).
     * Isso permite o uso do with(['ratings']) no Service.
     */
    public function ratings(): HasMany
    {
        return $this->hasMany(Rating::class);
    }
}
