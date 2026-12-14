<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $prefix = $this->isMethod('PATCH') ? 'sometimes|' : '';

        return [
            'titre'    => $prefix.'required|string|max:255',
            'auteur'   => $prefix.'required|string|max:150',
            'prix'     => $prefix.'required|numeric|min:0',
            'quantite' => $prefix.'required|integer|min:0',
        ];
    }
}
