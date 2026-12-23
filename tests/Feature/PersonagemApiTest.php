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
        Personagem::query()->create(['nome' => 'Akame', 'imagem' => '/img/personagens/akame.jpg']);
        Personagem::query()->create(['nome' => 'Mine', 'imagem' => '/img/personagens/mine.jpg']);
        Personagem::query()->create(['nome' => 'Tatsumi', 'imagem' => '/img/personagens/tatsumi.jpg']);

        $response = $this->getJson('/api/personagens');

        $response->assertOk()
            ->assertJsonCount(3)
            ->assertJsonPath('0.nome', 'Akame')
            ->assertJsonPath('0.imagem', '/img/personagens/akame.jpg')
            ->assertJsonPath('1.nome', 'Mine')
            ->assertJsonPath('2.nome', 'Tatsumi');
    }
}
