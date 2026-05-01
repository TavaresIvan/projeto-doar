<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();

            // 1. INVERSÃO DE PAPEIS
            // Quem cria é o necessitado (obrigatório)
            $table->foreignId('recipient_id')->constrained('users');

            // O voluntário assume depois (nullable)
            $table->foreignId('volunteer_id')->nullable()->constrained('users');

            // 2. CATEGORIZAÇÃO E LOCAL
            // Necessário para calcularmos o valor social e organizar o mural
            $table->foreignId('category_id')->constrained();
            $table->foreignId('address_id')->constrained('addresses');

            // 3. DADOS DO SERVIÇO
            $table->string('service_name'); // Ex: "Conserto de Chuveiro"

            // Datas agora são 'nullable' porque o voluntário e o cidadão 
            // podem combinar o melhor horário no chat após o match.
            $table->date('service_date')->nullable();
            $table->time('service_time')->nullable();

            // 4. VARIÁVEIS DO ALGORITMO (Que usamos no nosso Job)
            $table->string('urgency_level')->default('medium'); // low, medium, high
            $table->integer('estimated_hours')->default(1);

            // 5. STATUS DA MÁQUINA DE ESTADOS
            // Muda de 'available' para 'pending' (Na fila aguardando match)
            $table->string('status')->default('pending');

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
