<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAppointmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'service_name' => ['required', 'string', 'max:255'],
            'service_date' => ['required', 'date', 'after_or_equal:today'],
            'service_time' => ['required'],
            'city'         => ['required', 'string', 'max:100'],
            'state'        => ['required', 'string', 'max:100'],
            'zip_code'     => ['required', 'string', 'max:20'],
            'street'       => ['nullable', 'string', 'max:255'],
            'number'       => ['nullable', 'string', 'max:10'],
        ];
    }

    public function messages(): array
    {
        return [
            'service_date.required' => __('messages.MSG011'), // Data obrigatória
            'service_name.required' => __('messages.MSG012'), // Nome obrigatório
            'address_id.required'   => __('messages.MSG013'), // Local obrigatório
            'service_time.required' => __('messages.MSG014'), // Hora obrigatória
        ];
    }
}
