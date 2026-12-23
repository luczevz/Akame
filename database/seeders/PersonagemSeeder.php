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
        foreach (['Akame', 'Mine', 'Tatsumi'] as $nome) {
            Personagem::query()->firstOrCreate(['nome' => $nome]);
        }
    }
}
