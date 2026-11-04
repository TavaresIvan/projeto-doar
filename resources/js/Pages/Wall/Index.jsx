import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ auth, appointments, flash }) {
    // Usamos o useForm para fazer o POST de forma reativa e controlar o estado de "loading" do botão
    const { post, processing } = useForm();

    const handleMatch = (id) => {
        if (confirm('Deseja aceitar este pedido e se tornar o voluntário desta causa?')) {
            // Chama a rota wall.match (que você já tem no routes/web.php)
            post(route('wall.match', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Mural de Oportunidades</h2>}
        >
            <Head title="Mural de Oportunidades" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Alerta de Sucesso (Flash Message vinda do Controller) */}
                    {flash?.message && (
                        <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
                            <span className="block sm:inline">{flash.message}</span>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {appointments.map((item) => (
                            <div key={item.id} className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                                <div>
                                    {/* Cabeçalho do Card: Urgência e Categoria */}
                                    <div className="flex justify-between items-start mb-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                            item.urgency_level === 'high' ? 'bg-red-100 text-red-700' : 
                                            item.urgency_level === 'medium' ? 'bg-yellow-100 text-yellow-700' : 
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                            {item.urgency_level === 'high' ? 'Alta Prioridade' : item.urgency_level === 'medium' ? 'Média Prioridade' : 'Baixa Prioridade'}
                                        </span>
                                        <span className="text-gray-500 text-xs font-semibold uppercase">{item.category.name}</span>
                                    </div>
                                    
                                    {/* Corpo do Card */}
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.service_name}</h3>
                                    <p className="text-gray-600 text-sm mb-4 italic">Por: {item.recipient.name}</p>
                                    
                                    <div className="text-sm text-gray-700 bg-gray-50 p-3 rounded mb-4">
                                        <p className="mb-1">📍 <strong>Local:</strong> {item.address.neighborhood}, {item.address.city}</p>
                                        <p>⏱️ <strong>Estimativa:</strong> {item.estimated_hours} hora(s)</p>
                                    </div>
                                </div>

                                {/* Botão de Ação */}
                                <PrimaryButton 
                                    className="w-full justify-center py-3 bg-indigo-600 hover:bg-indigo-700" 
                                    onClick={() => handleMatch(item.id)}
                                    disabled={processing || item.recipient_id === auth.user.id}
                                >
                                    {item.recipient_id === auth.user.id ? 'Este é o seu pedido' : 'Aceitar Pedido'}
                                </PrimaryButton>
                            </div>
                        ))}

                        {/* Caso o mural esteja vazio */}
                        {appointments.length === 0 && (
                            <div className="col-span-full bg-white p-12 text-center rounded-lg border border-gray-200">
                                <h3 className="text-lg font-medium text-gray-900">Nenhum pedido no momento</h3>
                                <p className="mt-1 text-gray-500">O mural está vazio. Volte em breve para novas oportunidades de ajudar!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
