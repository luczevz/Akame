<?php

namespace Tests\Feature;

use App\Models\Personagem;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PersonagemApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_api_returns_personagens_from_database(): void
    {
        Personagem::query()->create(['nome' => 'Akame']);
        Personagem::query()->create(['nome' => 'Mine']);
        Personagem::query()->create(['nome' => 'Tatsumi']);

        $response = $this->getJson('/api/personagens');

        $response->assertOk()
            ->assertJsonCount(3)
            ->assertJsonPath('0.nome', 'Akame')
            ->assertJsonPath('1.nome', 'Mine')
            ->assertJsonPath('2.nome', 'Tatsumi');
    }
}
