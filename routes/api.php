<?php

use App\Http\Controllers\PersonagemController;
use Illuminate\Support\Facades\Route;

Route::get('/personagens', [PersonagemController::class, 'index']);
