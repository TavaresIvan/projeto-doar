<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Address extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Atributos que podem ser preenchidos (Mass Assignment).
     * Autorizamos os campos necessários para o UC003.
     */
    protected $fillable = [
        'street',
        'number',
        'neighborhood',
        'city',
        'state',
        'country',
        'zip_code',
    ];

    /**
     * Oculta campos internos na resposta para o React.
     */
    protected $hidden = [
        'created_at',
        'updated_at',
        'deleted_at',
    ];

    /**
     * Relacionamento: Um endereço pode estar em várias agendas.
     * (Ex: Uma ONG onde ocorrem vários atendimentos).
     */
    public function appointments(): HasMany
    {
        return $this->hasMany(Appointment::class);
    }

    /**
     * Relacionamento: Um endereço pode ser a residência de vários usuários.
     */
    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }
}
