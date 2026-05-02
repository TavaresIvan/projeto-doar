<?php

namespace App\Events;

use App\Models\Message;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

// O ShouldBroadcastNow faz o evento ser disparado instantaneamente no Reverb
class MessageSent implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $message;

    public function __construct(Message $message)
    {
        // Precisamos enviar a mensagem já com os dados do usuário para o React não quebrar
        $this->message = $message->load('user:id,name');
    }

    public function broadcastOn()
    {
        // Dispara o evento apenas em um "canal privado" exclusivo deste pedido
        return new PrivateChannel('chat.' . $this->message->appointment_id);
    }
}
