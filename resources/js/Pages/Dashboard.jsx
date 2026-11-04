import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Heart, Calendar, Clock, UserStar } from 'lucide-react';

export default function Dashboard({ auth, stats }) {
    // Formatação padrão Brasil [14/01/2026 às 20:00]
    const formatDateTime = (date, time) => {
        if (!date || !time) return '';
        const d = new Date(date).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
        const t = time.substring(0, 5);
        return `${d} às ${t}`;
    };

    const profile_type = [
        { value: 'volunteer', label: 'Beneficente' },
        { value: 'recipient', label: 'Beneficiado' },
        { value: 'admin', label: 'Administrador' },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800">Painel Geral</h2>}
        >
            <Head title="Painel Geral" />

            {/* Welcome Message */}
            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900">
                    Bem vindo, {auth.user.name}!
                </h3>
                <p className="text-gray-600">Você está logado como um <span className="font-bold text-blue-600">{profile_type.find(type => type.value === auth.user.profile_type)?.label || 'desconhecido'}</span>.</p>
            </div>

            <div className="py-12 px-6 space-y-6">
                {/* Cards de Estatísticas com cores vibrantes */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Calendar /></div>
                            <div>
                                <p className="text-sm text-gray-500 font-bold uppercase">Agendas Criadas</p>
                                <p className="text-2xl font-black">{stats.total_agendas}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-green-50 text-green-600 rounded-xl"><Clock /></div>
                            <div>
                                <p className="text-sm text-gray-500 font-bold uppercase">Agendamentos Ativos</p>
                                <p className="text-2xl font-black">{stats.total_booked}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl"><UserStar /></div>
                            <div>
                                <p className="text-sm text-gray-500 font-bold uppercase">Avaliação Média</p>
                                <p className="text-2xl font-black">5.0</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-blue-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <Heart className="text-red-500" fill="currentColor" size={20} />
                        Meu Impacto na Comunidade
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="flex flex-col">
                            <span className="text-4xl font-black text-blue-600">{stats.impact_hours}h</span>
                            <span className="text-sm text-gray-500 font-medium uppercase tracking-wide">Tempo Total Doado</span>
                            <p className="text-xs text-gray-400 mt-1 italic">* Baseado em atendimentos concluídos</p>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-4xl font-black text-green-600">{stats.people_helped}</span>
                            <span className="text-sm text-gray-500 font-medium uppercase tracking-wide">Pessoas Alcançadas</span>
                            <p className="text-xs text-gray-400 mt-1 italic">* Beneficiados únicos atendidos</p>
                        </div>
                    </div>
                </div>

                {/* Banner de Próximo Compromisso (Destaque Visual) */}
                {stats.next_event && (
                    <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-lg">
                        <span className="text-xs font-bold uppercase tracking-widest opacity-80">Próximo Compromisso</span>
                        <h2 className="text-3xl font-black mt-2">{stats.next_event.service_name}</h2>
                        <p className="mt-4 flex items-center gap-2 font-medium">
                            <Calendar size={20} />
                            {formatDateTime(stats.next_event.service_date, stats.next_event.service_time)}
                        </p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
