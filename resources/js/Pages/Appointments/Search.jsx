import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, useForm, router } from '@inertiajs/react';
import { Calendar, Clock, MapPin, Trash2, User, RefreshCw } from 'lucide-react';

export default function Search({ auth, appointments, filters }) {
    const { data, setData, get } = useForm({
        search: filters.search || '',
    });

    const handleSearch = (e) => {
        e.preventDefault();
        get(route('appointments.search')); // RN008: Filtrar serviços
    };

    const handleBooking = (id) => {
        // RN009: Botão agendar serviço
        router.patch(route('appointments.book', id));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="font-semibold text-xl text-gray-800">Serviços disponíveis</h2>}>
            <Head title="Buscar Serviços" />
            <div className="py-12"><div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                <form onSubmit={handleSearch} className="mb-6 flex gap-2">
                    <TextInput
                        className="w-full"
                        placeholder="Buscar por um serviço (ex: Dentista)..."
                        value={data.search}
                        onChange={e => setData('search', e.target.value)}
                    />
                    <PrimaryButton>Buscar</PrimaryButton>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {appointments.length > 0 ? appointments.map((appointment) => (
                        <div key={appointment.id} className="bg-white p-6 rounded-lg shadow">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900">{appointment.service_name}</h3>
                            </div>
                            <div className="space-y-3 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="text-blue-500" />
                                    <span className="font-medium">
                                        {new Date(appointment.service_date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={16} className="text-blue-500" />
                                    {appointment.service_time.substring(0, 5)}
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} className="text-blue-500" />
                                    {appointment.address.city}, {appointment.address.state}
                                </div>
                                <div className="flex items-center gap-2 pt-2 border-t border-gray-50">
                                    <User size={16} className="text-gray-400" />
                                    <span>{appointment.volunteer.name} (Beneficente)</span>
                                </div>
                            </div>
                            <PrimaryButton onClick={() => handleBooking(appointment.id)} className="mt-4">
                                Agendar Serviço
                            </PrimaryButton>
                        </div>
                    )) : (
                        <p className="text-gray-500 italic">Oh ou… Nenhum serviço encontrado :(</p>
                    )}
                </div>
            </div></div>
        </AuthenticatedLayout>
    );
}
