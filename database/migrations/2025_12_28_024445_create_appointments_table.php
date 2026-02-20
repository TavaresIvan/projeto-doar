<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void {
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('volunteer_id')->constrained('users');
            $table->foreignId('recipient_id')->nullable()->constrained('users');
            $table->foreignId('address_id')->constrained('addresses');
            $table->string('service_name');
            $table->date('service_date');
            $table->time('service_time');
            $table->string('status')->default('available');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
