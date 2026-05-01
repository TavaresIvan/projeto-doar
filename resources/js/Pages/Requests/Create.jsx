import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, useForm } from '@inertiajs/react';

// Recebemos 'categories' via props do Controller para popular o select
export default function Create({ auth, categories = [] }) {

    const { data, setData, post, processing, errors } = useForm({
        // 1. Dados do Serviço
        service_name: '',
        category_id: '',

        // 2. Variáveis do Algoritmo (Inteligência Social)
        urgency_level: 'medium',
        estimated_hours: 1,

        // 3. Localização (Presença Geográfica)
        zip_code: '',
        street: '',
        number: '',
        neighborhood: '', // Adicionado Bairro para o Mural
        city: '',
        state: '',
    });

    const submit = (e) => {
        e.preventDefault();
        // Apontando para a nova rota de Pedidos do Cidadão
        post(route('requests.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Pedir Ajuda</h2>}
        >
            <Head title="Pedir Ajuda" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg p-8 border border-gray-100">

                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-gray-900">Como podemos ajudar?</h3>
                            <p className="text-sm text-gray-500">Descreva sua necessidade. Um voluntário analisará seu pedido no Mural de Oportunidades.</p>
                        </div>

                        <form onSubmit={submit} className="space-y-8">

                            {/* SEÇÃO 1: O Pedido */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="service_name" value="O que você precisa? (Ex: Conserto de torneira, Aulas de reforço)" />
                                    <TextInput
                                        id="service_name"
                                        value={data.service_name}
                                        className="mt-1 block w-full"
                                        onChange={(e) => setData('service_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.service_name} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="category_id" value="Categoria do Serviço" />
                                    <select
                                        id="category_id"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                        required
                                    >
                                        <option value="" disabled>Selecione uma categoria...</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                    <InputError message={errors.category_id} className="mt-2" />
                                </div>
                            </div>

                            {/* SEÇÃO 2: Algoritmo de Criticidade (Vulnerability Score) */}
                            <div className="bg-blue-50 p-6 rounded-md border border-blue-100 space-y-6">
                                <div>
                                    <h4 className="text-md font-semibold text-blue-900 mb-4">Detalhes da Urgência</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <InputLabel htmlFor="urgency_level" value="Nível de Urgência" />
                                            <select
                                                id="urgency_level"
                                                className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                                value={data.urgency_level}
                                                onChange={(e) => setData('urgency_level', e.target.value)}
                                                required
                                            >
                                                <option value="low">Baixa (Pode esperar alguns dias)</option>
                                                <option value="medium">Média (Preciso em breve)</option>
                                                <option value="high">Alta (Urgente / Situação crítica)</option>
                                            </select>
                                            <InputError message={errors.urgency_level} className="mt-2" />
                                        </div>

                                        <div>
                                            <InputLabel htmlFor="estimated_hours" value="Tempo Estimado (Horas)" />
                                            <TextInput
                                                id="estimated_hours"
                                                type="number"
                                                min="1"
                                                max="40"
                                                value={data.estimated_hours}
                                                className="mt-1 block w-full"
                                                onChange={(e) => setData('estimated_hours', e.target.value)}
                                                required
                                            />
                                            <p className="text-xs text-gray-500 mt-1">Quanto tempo acha que leva para resolver?</p>
                                            <InputError message={errors.estimated_hours} className="mt-2" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SEÇÃO 3: Endereço (Geographic Presence) */}
                            <div>
                                <h4 className="text-md font-semibold text-gray-900 mb-4 border-b pb-2">Local do Serviço</h4>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <div className="md:col-span-1">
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
                                    <div className="md:col-span-2">
                                        <InputLabel htmlFor="street" value="Rua" />
                                        <TextInput
                                            id="street"
                                            value={data.street}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('street', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.street} className="mt-2" />
                                    </div>
                                    <div className="md:col-span-1">
                                        <InputLabel htmlFor="number" value="Número" />
                                        <TextInput
                                            id="number"
                                            value={data.number}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('number', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                    <div>
                                        <InputLabel htmlFor="neighborhood" value="Bairro" />
                                        <TextInput
                                            id="neighborhood"
                                            value={data.neighborhood}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('neighborhood', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.neighborhood} className="mt-2" />
                                    </div>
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
                                        <InputLabel htmlFor="state" value="Estado (UF)" />
                                        <TextInput
                                            id="state"
                                            value={data.state}
                                            className="mt-1 block w-full"
                                            onChange={(e) => setData('state', e.target.value)}
                                            required
                                            maxLength="2"
                                        />
                                        <InputError message={errors.state} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-8 border-t pt-6">
                                <PrimaryButton className="ms-4 px-6 py-3" disabled={processing}>
                                    Publicar Pedido de Ajuda
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}