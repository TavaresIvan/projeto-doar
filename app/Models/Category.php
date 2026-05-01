<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'base_weight',
    ];

    // Uma categoria tem vários pedidos (appointments)
    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }
}
