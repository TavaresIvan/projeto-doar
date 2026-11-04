<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAppointmentRequest;
use App\Services\AppointmentService;
use App\Services\AddressService;
use App\Jobs\ProcessServiceRequestVulnerability;
use App\Models\Appointment;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    // UC003: Visualizar agendas
    public function index(AppointmentService $service): Response
    {
        return Inertia::render('Appointments/Index', [
            'appointments' => $service->getUserAppointments(),
            'status' => session('message'), // Captura a MSG010 ou MSG016
        ]);
    }

    public function cancel(Appointment $appointment, AppointmentService $service): RedirectResponse
    {
        $service->cancel($appointment);

        return redirect()->route('appointments.index')
            ->with('message', __('messages.MSG016', [])); // "Serviço cancelado com sucesso!"
    }

    public function create(): Response
    {
        // Apenas renderiza o componente React que criamos (Appointments/Create.jsx)
        return Inertia::render('Appointments/Create');
    }

    // UC003: Efetuar Cadastro [cite: 324]
    public function store(StoreAppointmentRequest $request, AppointmentService $appointmentService, AddressService $addressService)
    {
        // Criamos o endereço com os dados validados
        $address = $addressService->create($request->only(['city', 'state', 'zip_code', 'street', 'number']));

        // Preparamos os dados da agenda e injetamos o ID do endereço recém-criado
        $data = $request->validated();
        $data['address_id'] = $address->id;

        $appointment = $appointmentService->create($data);

        // Dispara a consulta em segundo plano
        ProcessServiceRequestVulnerability::dispatch($appointment);

        return response()->json([
            'message' => 'Pedido criado com sucesso! Analisando prioridade...',
            'appointment' => $appointment
        ], 201);
    }

    public function search(Request $request, AppointmentService $service): Response
    {
        return Inertia::render('Appointments/Search', [
            'appointments' => $service->getAvailableServices($request->query('search')),
            'filters' => $request->only(['search'])
        ]);
    }

    public function book(Appointment $appointment, AppointmentService $service): RedirectResponse
    {
        $service->book($appointment);

        // Redireciona para "Minhas Agendas" com mensagem de sucesso (MSG009)
        return redirect()->route('appointments.index')
            ->with('message', __('messages.MSG009', []));
    }

    public function reactivate(Appointment $appointment, AppointmentService $service): \Illuminate\Http\RedirectResponse
    {
        $service->reactivate($appointment);

        // Usaremos uma nova mensagem MSG021
        return redirect()->route('appointments.index')
            ->with('message', __('messages.MSG022', []));
    }

    /**
     * Define a data e hora combinadas para um pedido em andamento
     */
    public function schedule(Request $request, Appointment $appointment)
    {
        // Garante que só pode marcar data se o pedido estiver "matched"
        if ($appointment->status->value !== 'matched') {
            return back()->withErrors(['error' => 'Só é possível agendar serviços que já possuem um voluntário.']);
        }

        $validated = $request->validate([
            'service_date' => 'required|date|after_or_equal:today',
            'service_time' => 'required|date_format:H:i',
        ]);

        $appointment->update([
            'service_date' => $validated['service_date'],
            'service_time' => $validated['service_time'],
        ]);

        return back()->with('message', 'Data e hora marcadas com sucesso!');
    }

    public function checkin(Appointment $appointment)
    {
        // Se já foi concluído antes, só avisa
        if ($appointment->status->value === 'completed') {
            return Inertia::render('Appointments/CheckinSuccess', [
                'message' => 'Este serviço já foi validado anteriormente!'
            ]);
        }

        // Se estiver tudo certo, atualiza para completed!
        $appointment->update([
            'status' => 'completed'
        ]);

        return Inertia::render('Appointments/CheckinSuccess', [
            'message' => 'Check-in realizado com sucesso! O serviço foi marcado como concluído.'
        ]);
    }
}
