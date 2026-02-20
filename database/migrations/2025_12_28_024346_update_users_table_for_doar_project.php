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
    Schema::table('users', function (Blueprint $table) {
        $table->string('cpf')->unique()->after('email');
            $table->date('birth_date')->nullable();
            $table->string('phone_number')->nullable();
            $table->enum('gender', ['M', 'F', 'Other'])->nullable();
            $table->string('profile_type')->default('recipient');
            $table->foreignId('address_id')->nullable()->constrained('addresses');
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
