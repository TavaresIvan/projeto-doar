import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Calendar, Clock, MapPin, Trash2, User, RefreshCw, CheckCircle, SquareCheckBig } from 'lucide-react';
import { useState } from 'react';
import RatingModal from '@/Components/RatingModal';

export default function Index({ auth, appointments, status }) {
    const isVolunteer = auth.user.profile_type === 'volunteer';

    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const handleCancel = (id) => {
        // RN015: Confirmação antes de cancelar
        if (confirm('Deseja realmente cancelar esse serviço?')) {
            router.patch(route('appointments.cancel', id));
        }
    };

    const handleReactivate = (id) => {
        router.patch(route('appointments.reactivate', id));
    };

    const appointment_status = [
        { value: 'available', label: 'Disponível', cite: 459 },
        { value: 'booked', label: 'Agendado', cite: 406 },
        { value: 'canceled', label: 'Cancelado', cite: 361 },
        { value: 'completed', label: 'Concluído', cite: 361 },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Minhas Agendas</h2>}
        >
            <Head title="Minhas Agendas" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Mensagem de Sucesso (MSG010 ou MSG016) */}
                    {status && (
                        <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg shadow-sm font-medium">
                            {status}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {appointments.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-lg font-bold text-gray-900">{item.service_name}</h3>
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === 'available' ? 'bg-green-100 text-green-700' :
                                            item.status === 'booked' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {appointment_status.find(status => status.value === item.status)?.label.toUpperCase() || 'DESCONHECIDO'}
                                        </span>
                                    </div>

                                    <div className="space-y-3 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-blue-500" />
                                            <span className="font-medium">
                                                {new Date(item.service_date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
                                                {" às "}
                                                {item.service_time.substring(0, 5)}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock size={16} className="text-blue-500" />
                                            {item.service_time}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin size={16} className="text-blue-500" />
                                            {item.address.city}, {item.address.state}
                                        </div>
                                        <div className="flex items-center gap-2 pt-2 border-t border-gray-50">
                                            <User size={16} className="text-gray-400" />
                                            <span className="text-sm font-medium text-gray-700">
                                                {auth.user.profile_type === 'volunteer' ? (
                                                    item.recipient
                                                        ? `${item.recipient.name} (Beneficiado)`
                                                        : <span className="text-orange-500 italic">Aguardando beneficiado...</span>
                                                ) : (
                                                    `${item.volunteer.name} (Beneficente)`
                                                )}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Ações: Cancelar (UC006) */}
                                    {item.status !== 'canceled' && item.status !== 'completed' && (
                                        <div className="mt-6 flex justify-end">
                                            <button
                                                onClick={() => handleCancel(item.id)}
                                                className="flex items-center gap-2 text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
                                            >
                                                <Trash2 size={16} />
                                                Cancelar Serviço
                                            </button>
                                        </div>
                                    )}
                                    {/* Botão Reativar */}
                                    {item.status === 'canceled' && (
                                        <div className="mt-6 flex justify-end">
                                            <button
                                                onClick={() => handleReactivate(item.id)}
                                                className="flex items-center gap-2 text-green-600 hover:text-green-800 text-sm font-medium transition-colors font-bold"
                                            >
                                                <RefreshCw size={16} />
                                                Reativar Serviço
                                            </button>
                                        </div>
                                    )}
                                    {/* Botão Avaliar */}
                                    {(item.status === 'booked' || item.status === 'completed') && !item.user_has_rated && (
                                        <button
                                            onClick={() => setSelectedAppointment(item)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-blue-700 transition"
                                        >
                                            <CheckCircle size={18} />
                                            {item.status === 'completed' ? 'Avaliar Serviço' : 'Concluir e Avaliar'}
                                        </button>
                                    )}

                                    {item.user_has_rated && (
                                        <div className="mt-6 flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-xl">
                                            <span>Você já avaliou este serviço</span>
                                            <SquareCheckBig size={18} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {appointments.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                            <p className="text-gray-500">Nenhum agendamento encontrado.</p>
                            {isVolunteer && (
                                <Link href={route('appointments.create')} className="text-blue-600 font-semibold hover:underline mt-2 inline-block">
                                    Crie sua primeira agenda agora
                                </Link>
                            )}
                        </div>
                    )}
                </div>
            </div>
            {/* Renderização Condicional do Modal de Avaliação */}
            {selectedAppointment && (
                <RatingModal
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                />
            )}
        </AuthenticatedLayout>
    );
}
