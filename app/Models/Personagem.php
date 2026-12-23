<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['nome', 'imagem'])]
class Personagem extends Model
{
    protected $table = 'personagens';
}
