<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreRatingRequest;
use App\Services\RatingService;
use App\Models\Appointment;
use Illuminate\Support\Facades\Auth;

class RatingController extends Controller
{
    public function store(StoreRatingRequest $request, RatingService $service)
    {
        $appointment = Appointment::findOrFail($request->appointment_id);

        // Determina quem está sendo avaliado (o oposto de quem está logado)
        $ratedId = (Auth::id() === $appointment->volunteer_id)
            ? $appointment->recipient_id
            : $appointment->volunteer_id;

        $service->createRating([
            'appointment_id' => $appointment->id,
            'evaluator_id'   => Auth::id(),
            'rated_id'       => $ratedId,
            'stars'          => $request->stars,
            'comment'        => $request->comment,
        ]);

        return redirect()->back()->with('message', 'Avaliação enviada com sucesso!');
    }
}
