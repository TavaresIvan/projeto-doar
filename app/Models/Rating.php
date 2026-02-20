<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Rating extends Model
{
    protected $fillable = ['appointment_id', 'evaluator_id', 'rated_id', 'stars', 'comment'];

    // Relacionamentos para o TCC
    public function appointment() { return $this->belongsTo(Appointment::class); }
}
