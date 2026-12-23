<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

Route::get('/aula', function () {
    return 'Aula pratica: esta rota foi criada por mim.';
});

Route::get('/aula-home', function () {
    return 'Passo 1: a rota da pagina de estudo existe.';
});
