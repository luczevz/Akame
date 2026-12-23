<?php

namespace App\Http\Controllers;

use App\Models\Personagem;
use Illuminate\Http\JsonResponse;

class PersonagemController extends Controller
{
    public function index(): JsonResponse
    {
        $personagens = Personagem::query()
            ->orderBy('id')
            ->get(['id', 'nome', 'imagem']);

        return response()->json($personagens);
    }
}
