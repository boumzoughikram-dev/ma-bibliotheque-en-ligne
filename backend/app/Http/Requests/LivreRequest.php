<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class LivreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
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
    public function authorize(): bool { return true; }

}
