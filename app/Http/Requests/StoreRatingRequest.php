<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreRatingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'appointment_id' => ['required', 'exists:appointments,id'],
            'stars'          => ['required', 'integer', 'min:1', 'max:5'], // RN017
            'comment'        => ['nullable', 'string', 'max:500'],
        ];
    }
}
