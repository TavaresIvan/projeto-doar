<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Saúde e Bem-estar', 'base_weight' => 5, 'description' => 'Apoio médico, psicológico, enfermagem.'],
            ['name' => 'Assessoria Jurídica', 'base_weight' => 4, 'description' => 'Orientações legais e apoio burocrático.'],
            ['name' => 'Educação e Aulas', 'base_weight' => 3, 'description' => 'Reforço escolar, mentoria, aulas de idiomas.'],
            ['name' => 'Manutenção Doméstica', 'base_weight' => 3, 'description' => 'Elétrica, hidráulica, pequenos reparos.'],
            ['name' => 'Apoio Tecnológico', 'base_weight' => 2, 'description' => 'Conserto de computadores, ajuda com internet.'],
            ['name' => 'Apoio Geral', 'base_weight' => 1, 'description' => 'Companhia, ajuda com compras, transporte.'],
        ];

        foreach ($categories as $cat) {
            Category::create($cat);
        }
    }
}
