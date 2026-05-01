<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use App\Enums\ProfileType;
use App\Models\Address;
use App\Models\Strike;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'cpf',             // Adicionar para RN002 [cite: 221]
        'profile_type',    // Adicionar para RN002 [cite: 221]
        'phone_number',    // Adicionar conforme banco de dados [cite: 455]
        'birth_date',      // Opcional conforme seu TCC [cite: 455]
        'gender',          // Opcional conforme seu TCC [cite: 455]
        'address_id',      // Chave estrangeira para o local
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'profile_type' => ProfileType::class, // Cast para o Enum SOLID
        ];
    }

    /**
     * Relacionamento: O usuário possui um endereço residencial.
     */
    public function address(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Address::class);
    }

    public function strikes()
    {
        return $this->hasMany(Strike::class);
    }

    /**
     * Helper elegante para saber se o usuário está banido
     */
    public function isBanned(): bool
    {
        return $this->strikes()->count() >= 3;
    }
}
