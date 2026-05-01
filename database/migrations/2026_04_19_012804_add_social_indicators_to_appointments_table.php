<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('appointments', function (Blueprint $table) {
            // Score social (0.00 a 10.00)
            $table->decimal('vulnerability_score', 4, 2)->default(0)->index();

            // Valor social (ex: 4 horas de doação X valor da hora do profissional)
            $table->decimal('estimated_social_value', 10, 2)->default(0);

            // Controle de quando consultamos o governo por último
            $table->timestamp('gov_synced_at')->nullable();
        });
    }

    public function down()
    {
        Schema::table('appointments', function (Blueprint $table) {
            $table->dropColumn(['vulnerability_score', 'estimated_social_value', 'gov_synced_at']);
        });
    }
};
