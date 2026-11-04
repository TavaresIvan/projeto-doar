import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Calendar, Clock, MapPin, Trash2, User, RefreshCw, CheckCircle, SquareCheckBig, CalendarPlus, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import RatingModal from '@/Components/RatingModal';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { QRCodeSVG } from 'qrcode.react';
import { QrCode } from 'lucide-react';

export default function Index({ auth, appointments, status }) {
    const isVolunteer = auth.user.profile_type === 'volunteer';

    const [localAppointments, setLocalAppointments] = useState(appointments);

    const [qrCodeAppointment, setQrCodeAppointment] = useState(null);

    useEffect(() => {
        setLocalAppointments(appointments);
    }, [appointments]);

    // Ouve as mensagens via WebSocket
    useEffect(() => {
        const activeIds = appointments
            .filter(item => item.status === 'matched' || item.status?.value === 'matched')
            .map(item => item.id);

        activeIds.forEach(id => {
            window.Echo.private(`chat.${id}`)
                .listen('MessageSent', (e) => {
                    console.log(`🔔 Websocket: Mensagem recebida no pedido ${id}!`, e);

                    if (e.message.user_id !== auth.user.id) {
                        setLocalAppointments(prev => prev.map(app => {
                            if (app.id === id) {
                                return {
                                    ...app,
                                    unread_messages_count: (app.unread_messages_count || 0) + 1
                                };
                            }
                            return app;
                        }));
                    }
                });
        });

        return () => {
            activeIds.forEach(id => window.Echo.leave(`chat.${id}`));
        };
    }, [appointments, auth.user.id]);

    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [schedulingAppointment, setSchedulingAppointment] = useState(null);

    // Formulário para enviar a nova data e hora
    const { data, setData, patch, processing, errors, reset, clearErrors } = useForm({
        service_date: '',
        service_time: '',
    });

    const handleCancel = (id) => {
        if (confirm('Deseja realmente cancelar esta solicitação?')) {
            router.patch(route('appointments.cancel', id));
        }
    };

    const handleReactivate = (id) => {
        router.patch(route('appointments.reactivate', id));
    };

    // Abre o modal e limpa sujeiras de tentativas anteriores
    const openScheduleModal = (appointment) => {
        clearErrors();
        reset();
        setSchedulingAppointment(appointment);
    };

    // Dispara a requisição para o backend
    const submitSchedule = (e) => {
        e.preventDefault();
        patch(route('appointments.schedule', schedulingAppointment.id), {
            onSuccess: () => setSchedulingAppointment(null),
        });
    };

    const appointment_status = {
        pending: { label: 'No Mural', color: 'bg-yellow-100 text-yellow-800' },
        matched: { label: 'Em Atendimento', color: 'bg-blue-100 text-blue-800' },
        canceled: { label: 'Cancelado', color: 'bg-red-100 text-red-800' },
        completed: { label: 'Concluído', color: 'bg-green-100 text-green-800' },
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Meus Pedidos</h2>}
        >
            <Head title="Meus Pedidos" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {status && (
                        <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg shadow-sm font-medium">
                            {status}
                        </div>
                    )}

                    <div className="flex justify-end mb-6">
                        {!isVolunteer && (
                            <Link
                                href={route('requests.create')}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition"
                            >
                                + Nova Solicitação
                            </Link>
                        )}
                        {isVolunteer && (
                            <Link
                                href={route('wall.index')}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition"
                            >
                                Ver Mural de Oportunidades
                            </Link>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {localAppointments.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-lg font-bold text-gray-900">{item.service_name}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${appointment_status[item.status]?.color || 'bg-gray-100 text-gray-800'}`}>
                                            {appointment_status[item.status]?.label.toUpperCase() || 'DESCONHECIDO'}
                                        </span>
                                    </div>

                                    <div className="space-y-3 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className={item.service_date ? "text-blue-500" : "text-gray-400"} />
                                            <span className={item.service_date ? "font-medium" : "italic text-gray-400"}>
                                                {item.service_date ? new Date(item.service_date).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : 'Data a combinar'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock size={16} className={item.service_time ? "text-blue-500" : "text-gray-400"} />
                                            <span className={item.service_time ? "" : "italic text-gray-400"}>
                                                {item.service_time ? item.service_time.substring(0, 5) : 'Horário a combinar'}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <MapPin size={16} className="text-blue-500" />
                                            {item.address?.city}, {item.address?.state}
                                        </div>

                                        <div className="flex items-center gap-2 pt-3 mt-3 border-t border-gray-50">
                                            <User size={16} className="text-gray-400" />
                                            <span className="text-sm font-medium text-gray-700">
                                                {isVolunteer ? (
                                                    `Beneficiado: ${item.recipient?.name || 'Desconhecido'}`
                                                ) : (
                                                    item.volunteer
                                                        ? `Voluntário: ${item.volunteer.name}`
                                                        : <span className="text-orange-500 italic">Aguardando voluntário...</span>
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 pt-0 mt-auto">
                                    <div className="flex flex-col gap-3">
                                        {/* Botão do Chat Interno com a Badge */}
                                        {item.status === 'matched' && (
                                            <Link
                                                href={route('chat.show', item.id)}
                                                className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl font-bold hover:bg-blue-100 transition border border-blue-100"
                                            >
                                                <MessageCircle size={18} />
                                                Abrir Chat Interno
                                                {item.unread_messages_count > 0 && (
                                                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
                                                        {item.unread_messages_count}
                                                    </span>
                                                )}
                                            </Link>
                                        )}

                                        {/* Botão de Exibir QR Code (Apenas para o Cidadão) */}
                                        {item.status === 'matched' && item.service_date && !isVolunteer && (
                                            <button
                                                onClick={() => setQrCodeAppointment(item)}
                                                className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-purple-700 transition"
                                            >
                                                <QrCode size={18} />
                                                Exibir Código de Check-in
                                            </button>
                                        )}

                                        {/* Botão Avaliar (Só aparece APÓS o check-in do voluntário) */}
                                        {item.status === 'completed' && !item.user_has_rated && (
                                            <button
                                                onClick={() => setSelectedAppointment(item)}
                                                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
                                            >
                                                <CheckCircle size={18} />
                                                Avaliar Serviço
                                            </button>
                                        )}

                                        {item.user_has_rated && (
                                            <div className="w-full flex items-center justify-center gap-2 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-xl">
                                                <span>Serviço Avaliado</span>
                                                <SquareCheckBig size={18} />
                                            </div>
                                        )}

                                        {/* Ações: Cancelar */}
                                        {item.status !== 'canceled' && item.status !== 'completed' && (
                                            <button
                                                onClick={() => handleCancel(item.id)}
                                                className="w-full flex items-center justify-center gap-2 py-2 text-red-600 hover:bg-red-50 rounded-xl text-sm font-medium transition-colors border border-transparent hover:border-red-100"
                                            >
                                                <Trash2 size={16} />
                                                Cancelar Pedido
                                            </button>
                                        )}

                                        {/* Botão Reativar */}
                                        {item.status === 'canceled' && (
                                            <button
                                                onClick={() => handleReactivate(item.id)}
                                                className="w-full flex items-center justify-center gap-2 py-2 text-green-600 hover:bg-green-50 rounded-xl text-sm font-bold transition-colors border border-transparent hover:border-green-100"
                                            >
                                                <RefreshCw size={16} />
                                                Reativar Pedido
                                            </button>
                                        )}

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {localAppointments.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-gray-200 mt-6">
                            <p className="text-gray-500 mb-2">Você ainda não tem nenhum pedido registrado.</p>
                            {!isVolunteer ? (
                                <Link href={route('requests.create')} className="text-indigo-600 font-semibold hover:underline mt-2 inline-block">
                                    Peça ajuda agora mesmo
                                </Link>
                            ) : (
                                <Link href={route('wall.index')} className="text-indigo-600 font-semibold hover:underline mt-2 inline-block">
                                    Explore o mural e encontre alguém para ajudar
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {selectedAppointment && (
                <RatingModal
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                />
            )}

            {/* Modal de Agendamento */}
            <Modal show={schedulingAppointment !== null} onClose={() => setSchedulingAppointment(null)}>
                <form onSubmit={submitSchedule} className="p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-2">
                        Combinar Data e Horário
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Confirme os dados que você e o outro usuário combinaram pelo chat ou telefone.
                    </p>

                    <div className="space-y-4">
                        <div>
                            <InputLabel htmlFor="service_date" value="Data do Serviço" />
                            <TextInput
                                id="service_date"
                                type="date"
                                className="mt-1 block w-full"
                                value={data.service_date}
                                onChange={(e) => setData('service_date', e.target.value)}
                                required
                            />
                            <InputError message={errors.service_date} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="service_time" value="Horário Estimado" />
                            <TextInput
                                id="service_time"
                                type="time"
                                className="mt-1 block w-full"
                                value={data.service_time}
                                onChange={(e) => setData('service_time', e.target.value)}
                                required
                            />
                            <InputError message={errors.service_time} className="mt-2" />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <SecondaryButton onClick={() => setSchedulingAppointment(null)}>
                            Cancelar
                        </SecondaryButton>
                        <PrimaryButton disabled={processing} className="bg-indigo-600">
                            Confirmar
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Modal do QR Code */}
            <Modal show={qrCodeAppointment !== null} onClose={() => setQrCodeAppointment(null)}>
                <div className="p-8 flex flex-col items-center text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Código de Check-in
                    </h2>
                    <p className="text-sm text-gray-500 mb-8">
                        Mostre este código para o voluntário <b>{qrCodeAppointment?.volunteer?.name}</b> quando ele chegar no local.
                    </p>

                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        {qrCodeAppointment && (
                            <QRCodeSVG
                                value={qrCodeAppointment.checkin_url}
                                size={250}
                                level={"H"} // Alto nível de correção de erro (fácil de ler)
                                includeMargin={true}
                            />
                        )}
                    </div>

                    <div className="mt-8 w-full flex justify-end">
                        <SecondaryButton onClick={() => setQrCodeAppointment(null)}>
                            Fechar
                        </SecondaryButton>
                    </div>
                </div>
            </Modal>

        </AuthenticatedLayout>
    );
}