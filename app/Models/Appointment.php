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

    protected $appends = ['checkin_url'];

    /**
     * Atributos que podem ser preenchidos via requisição (Mass Assignment).
     */
    protected $fillable = [
        'recipient_id',
        'volunteer_id',
        'category_id',
        'address_id',
        'service_name',
        'service_date',
        'service_time',
        'urgency_level',
        'estimated_hours',
        'status',
        'vulnerability_score',
        'estimated_social_value',
        'gov_synced_at',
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
        'gov_synced_at' => 'datetime',
    ];

    /**
     * Cria o gerador da URL assinada e gera um link criptografado que se autodestrói em 24 horas
     */
    public function getCheckinUrlAttribute()
    {
        return \Illuminate\Support\Facades\URL::temporarySignedRoute(
            'appointments.checkin',
            now()->addHours(24),
            ['appointment' => $this->id]
        );
    }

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

    /**
     * Relacionamento: O serviço pertence a uma Categoria.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function messages()
    {
        return $this->hasMany(Message::class);
    }
}
