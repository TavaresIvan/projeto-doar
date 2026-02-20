import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, useForm } from '@inertiajs/react';

export default function Create({ auth }) {
    // Inicialização do formulário com os campos obrigatórios
    const { data, setData, post, processing, errors } = useForm({
        service_name: '',
        service_date: '',
        service_time: '',
        // Campos de endereço (Location) exigidos pelo TCC
        street: '',
        number: '',
        city: '',
        state: '',
        zip_code: '',
        country: 'Brazil',
    });

    const submit = (e) => {
        e.preventDefault();
        // Rota que criamos no Controller para processar a lógica SOLID
        post(route('appointments.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Criar Agenda</h2>}
        >
            <Head title="Criar Agenda" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <form onSubmit={submit} className="space-y-6">

                            {/* Nome do Serviço */}
                            <div>
                                <InputLabel htmlFor="service_name" value="Nome do serviço" />
                                <TextInput
                                    id="service_name"
                                    value={data.service_name}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData('service_name', e.target.value)}
                                    required
                                />
                                <InputError message={errors.service_name} className="mt-2" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Data do Serviço */}
                                <div>
                                    <InputLabel htmlFor="service_date" value="Data" />
                                    <TextInput
                                        id="service_date"
                                        type="date"
                                        value={data.service_date}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('service_date', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.service_date} className="mt-2" />
                                </div>

                                {/* Hora do Serviço */}
                                <div>
                                    <InputLabel htmlFor="service_time" value="Hora" />
                                    <TextInput
                                        id="service_time"
                                        type="time"
                                        value={data.service_time}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('service_time', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.service_time} className="mt-2" />
                                </div>
                            </div>

                            {/* Seção de Localização (Address) */}
                            <div className="border-t pt-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Endereço do serviço</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="md:col-span-2">
                                        <InputLabel htmlFor="street" value="Rua" />
                                        <TextInput
                                            id="street"
                                            value={data.street}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('street', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="number" value="Número" />
                                        <TextInput
                                            id="number"
                                            value={data.number}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('number', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                    {/* Campos obrigatórios para satisfazer MSG013  */}
                                    <div>
                                        <InputLabel htmlFor="city" value="Cidade" />
                                        <TextInput
                                            id="city"
                                            value={data.city}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('city', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.city} className="mt-2" />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="state" value="Estado" />
                                        <TextInput
                                            id="state"
                                            value={data.state}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('state', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.state} className="mt-2" />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="zip_code" value="CEP" />
                                        <TextInput
                                            id="zip_code"
                                            value={data.zip_code}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('zip_code', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.zip_code} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-4">
                                <PrimaryButton className="ms-4" disabled={processing}>
                                    Cadastrar Agenda
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
