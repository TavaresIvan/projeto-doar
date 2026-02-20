<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAddressRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'street'       => ['nullable', 'string', 'max:255'],
            'number'       => ['nullable', 'string', 'max:10'],
            'neighborhood' => ['nullable', 'string', 'max:255'],
            'city'         => ['required', 'string', 'max:100'], // Obrigatório
            'state'        => ['required', 'string', 'max:100'], // Obrigatório
            'zip_code'     => ['required', 'string', 'max:20'],  // Obrigatório
            'country'      => ['required', 'string', 'max:100'],
        ];
    }

    public function messages(): array
    {
        return [
            'city.required'     => __('messages.MSG013', []), // Local do serviço é obrigatório [cite: 230]
            'state.required'    => __('messages.MSG013', []),
            'zip_code.required' => __('messages.MSG013', []),
        ];
    }
}
