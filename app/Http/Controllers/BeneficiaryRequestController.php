<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Address;
use App\Models\Category;
use App\Jobs\ProcessServiceRequestVulnerability;
use App\Enums\AppointmentStatus;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class BeneficiaryRequestController extends Controller
{
    public function create()
    {
        // Busca as categorias no banco para preencher o Select do form
        $categories = Category::orderBy('name')->get(['id', 'name']);

        return Inertia::render('Requests/Create', [
            'categories' => $categories
        ]);
    }

    public function store(Request $request)
    {
        // 1. Validação adaptada para receber os dados do formulário React
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'service_name' => 'required|string|max:255',
            'urgency_level' => 'required|in:low,medium,high',
            'estimated_hours' => 'nullable|integer|min:1',
            // Campos de endereço vindos do form
            'zip_code' => 'required|string',
            'street' => 'required|string',
            'number' => 'required|string',
            'neighborhood' => 'required|string',
            'city' => 'required|string',
            'state' => 'required|string|size:2',
        ]);

        // 2. Usamos DB Transaction: se falhar o appointment, não salva o endereço órfão
        $appointment = DB::transaction(function () use ($validated) {

            // Primeiro, criamos o registro do endereço físico
            $address = Address::create([
                'zip_code' => $validated['zip_code'],
                'street' => $validated['street'],
                'number' => $validated['number'],
                'neighborhood' => $validated['neighborhood'],
                'city' => $validated['city'],
                'state' => $validated['state'],
            ]);

            // Depois, criamos o pedido já com o address_id gerado acima
            return Appointment::create([
                'recipient_id' => Auth::id(),
                'category_id' => $validated['category_id'],
                'address_id' => $address->id,
                'service_name' => $validated['service_name'],
                'urgency_level' => $validated['urgency_level'],
                'estimated_hours' => $validated['estimated_hours'] ?? 1,
                'status' => AppointmentStatus::PENDING,
            ]);
        });

        // 3. A MÁGICA: Dispara o Job que vai na CGU e calcula a prioridade (Mantido intacto!)
        ProcessServiceRequestVulnerability::dispatch($appointment);

        // Mudei o redirecionamento para 'dashboard'. 
        // Como quem cria o pedido é o Cidadão (Beneficiado), ele provavelmente 
        // deve ir para o painel de acompanhamento dele, e não para o Mural dos voluntários.
        return redirect()->route('dashboard')
            ->with('message', 'Pedido registrado com sucesso! Nossa inteligência já está calculando a sua prioridade.');
    }
}
