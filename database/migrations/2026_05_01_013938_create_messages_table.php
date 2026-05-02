<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            // A qual pedido de ajuda essa mensagem pertence
            $table->foreignId('appointment_id')->constrained()->onDelete('cascade');
            // Quem enviou a mensagem (pode ser o voluntário ou o cidadão)
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            $table->text('content');
            $table->timestamp('read_at')->nullable(); // Para o futuro "✓✓ visualizado"
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
