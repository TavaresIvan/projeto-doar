import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';

export default function Show({ auth, appointment, messages }) {
    // Identifica com quem estamos conversando para exibir no topo
    const isVolunteer = auth.user.id === appointment.volunteer_id;
    const otherPersonName = isVolunteer ? appointment.recipient.name : appointment.volunteer.name;
    const otherPersonRole = isVolunteer ? 'Beneficiado' : 'Voluntário';

    // 1. Estado local para permitir a injeção em tempo real de novas mensagens via WebSocket
    const [chatMessages, setChatMessages] = useState(messages);

    // Referência para forçar o scroll para o fim da lista de mensagens
    const messagesEndRef = useRef(null);

    const { data, setData, post, processing, reset } = useForm({
        content: '',
    });

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // 2. Atualiza a lista caso o Inertia faça um refresh nos dados nativos
    useEffect(() => {
        setChatMessages(messages);
    }, [messages]);

    // Rola para baixo sempre que a lista do estado (chatMessages) for atualizada
    useEffect(() => {
        scrollToBottom();
    }, [chatMessages]);

    // 3. A MÁGICA: Conexão WebSocket com o Laravel Echo
    useEffect(() => {
        // Escuta o canal privado do agendamento específico
        const channel = window.Echo.private(`chat.${appointment.id}`)
            .listen('MessageSent', (e) => {
                // Quando o Echo detecta o evento 'MessageSent', ele injeta a mensagem no array local.
                // Verificamos o user_id para não duplicar a mensagem de quem acabou de enviar.
                if (e.message.user_id !== auth.user.id) {
                    setChatMessages((prevMessages) => [...prevMessages, e.message]);
                    axios.post(route('chat.read', appointment.id))
                        .catch(error => console.error("Erro ao marcar como lida:", error));
                }
            });

        // Cleanup: Fecha a conexão ao sair da tela para não gastar recursos
        return () => {
            window.Echo.leave(`chat.${appointment.id}`);
        };
    }, [appointment.id, auth.user.id]);

    const submit = (e) => {
        e.preventDefault();
        if (!data.content.trim()) return;

        post(route('chat.store', appointment.id), {
            onSuccess: () => reset('content'),
            preserveScroll: true, // Mantém a tela onde está para não piscar
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('appointments.index')}
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </Link>
                    <div>
                        <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                            {appointment.service_name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            Conversando com <strong>{otherPersonName}</strong> ({otherPersonRole})
                        </p>
                    </div>
                </div>
            }
        >
            <Head title={`Chat - ${appointment.service_name}`} />

            <div className="py-8">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    {/* Container do Chat (Design Flat e Minimalista) */}
                    <div className="bg-[#f0f4f8] border border-gray-200 shadow-sm sm:rounded-2xl flex flex-col h-[70vh] overflow-hidden">

                        {/* Área de Mensagens */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {chatMessages.length === 0 ? (
                                <div className="flex items-center justify-center h-full text-gray-500 text-sm bg-white p-4 rounded-xl border border-dashed border-gray-300 mx-12 text-center">
                                    Nenhuma mensagem ainda. Envie um "Olá" para começar a combinar os detalhes do serviço!
                                </div>
                            ) : (
                                chatMessages.map((msg) => {
                                    const isMe = msg.user_id === auth.user.id;

                                    return (
                                        <div
                                            key={msg.id}
                                            className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-[75%] px-5 py-3 text-sm shadow-sm ${isMe
                                                    ? 'bg-blue-600 text-white rounded-l-2xl rounded-tr-2xl' // Cor sólida e vibrante
                                                    : 'bg-white text-gray-800 border border-gray-100 rounded-r-2xl rounded-tl-2xl'
                                                    }`}
                                            >
                                                <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                                <div
                                                    className={`text-right mt-1 text-[11px] ${isMe ? 'text-blue-100' : 'text-gray-400'
                                                        }`}
                                                >
                                                    {new Date(msg.created_at).toLocaleTimeString('pt-BR', {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                            {/* Elemento invisível que serve de âncora para o scroll automático */}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="bg-white border-t border-gray-200 p-4">
                            <form onSubmit={submit} className="flex gap-3 relative">
                                <input
                                    type="text"
                                    value={data.content}
                                    onChange={(e) => setData('content', e.target.value)}
                                    placeholder="Digite sua mensagem..."
                                    className="flex-1 rounded-full border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 px-6 py-3 bg-gray-50 shadow-inner"
                                    autoComplete="off"
                                />
                                <button
                                    type="submit"
                                    disabled={processing || !data.content.trim()}
                                    className="bg-blue-600 text-white rounded-full p-3 w-12 h-12 flex items-center justify-center hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                                >
                                    <Send size={20} className="ml-1" />
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}