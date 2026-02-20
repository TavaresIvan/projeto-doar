<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class UserService
{
    /**
     * Efetuar Cadastro (FP01 - UC001) [cite: 252]
     */
    public function create(array $data): User
    {
        return DB::transaction(function () use ($data) {
            return User::create([
                'name' => $data['name'],
                'email' => $data['email'],
                'cpf' => $data['cpf'],
                'password' => Hash::make($data['password']),
                'profile_type' => $data['profile_type'],
                'phone_number' => $data['phone_number'] ?? null,
            ]);
        });
    }

    /**
     * Atualizar Perfil (FA3.2.2 - UC001) [cite: 262]
     */
    public function update(User $user, array $data): bool
    {
        return $user->update($data);
    }

    /**
     * Exclusão Lógica (UC001) [cite: 248]
     */
    public function delete(User $user): bool
    {
        return $user->delete();
    }
}
