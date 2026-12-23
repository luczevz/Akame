<?php

namespace Database\Seeders;

use App\Models\Personagem;
use Illuminate\Database\Seeder;

class PersonagemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $personagens = [
            ['nome' => 'Akame', 'imagem' => '/img/personagens/akame.jpg'],
            ['nome' => 'Mine', 'imagem' => '/img/personagens/mine.jpg'],
            ['nome' => 'Tatsumi', 'imagem' => '/img/personagens/tatsumi.jpg'],
            ['nome' => 'Leone', 'imagem' => '/img/personagens/leone.jpg'],
            ['nome' => 'Sheele', 'imagem' => '/img/personagens/sheele.jpg'],
            ['nome' => 'Lubbock', 'imagem' => '/img/personagens/lubbock.jpg'],
            ['nome' => 'Bulat', 'imagem' => '/img/personagens/bulat.jpg'],
        ];

        foreach ($personagens as $personagem) {
            Personagem::query()->updateOrCreate(
                ['nome' => $personagem['nome']],
                ['imagem' => $personagem['imagem']]
            );
        }
    }
}
