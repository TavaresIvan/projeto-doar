<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('strikes', function (Blueprint $table) {
            $table->id();

            // Quem tomou o strike
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            // Em qual pedido ocorreu a infração (opcional, pois o pedido pode ser apagado)
            $table->foreignId('appointment_id')->nullable()->constrained()->nullOnDelete();

            // Motivo da penalidade (Ex: "Renda incompatível com o local", "Falta de respeito")
            $table->string('reason');

            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('strikes');
    }
};
