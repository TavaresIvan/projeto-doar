<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use App\Enums\ProfileType;
use Illuminate\Validation\Rules\Enum;
use App\Rules\Cpf; // Importação da sua regra SOLID

class StoreUserRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            // RN002: Nome, e-mail e perfil são obrigatórios [cite: 221]
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:100', 'unique:users'], // RN006 [cite: 221]

            // RN004: CPF único e validado pela nossa classe customizada [cite: 221]
            // REMOVEMOS a string 'cpf' e usamos o objeto 'new Cpf()'
            'cpf' => ['required', 'string', 'unique:users', new Cpf()],

            'password' => ['required', 'confirmed', 'min:6'], // RN005 [cite: 221]
            'profile_type' => ['required', new Enum(ProfileType::class)],
            'phone_number' => ['nullable', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            // Mapeamento das mensagens conforme a Tabela 08 do seu TCC
            'cpf.required' => __('messages.MSG005'), // CPF obrigatório
            'cpf.unique'   => __('messages.MSG021'), // RN004 [cite: 221]
            'email.email'  => __('messages.MSG003'), // E-mail inválido
            'password.min' => __('messages.MSG004'), // Senha curta
            'name.required' => __('messages.MSG006'), // Nome obrigatório
            'profile_type.required' => __('messages.MSG007'), // Perfil obrigatório
        ];
    }
}
