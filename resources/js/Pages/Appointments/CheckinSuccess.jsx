import { Head } from '@inertiajs/react';
import { CheckCircle } from 'lucide-react';

export default function CheckinSuccess({ message }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gray-100">
            <Head title="Check-in Realizado" />

            <div className="w-full sm:max-w-md mt-6 px-6 py-12 bg-white shadow-md overflow-hidden sm:rounded-lg flex flex-col items-center text-center">
                <CheckCircle size={80} className="text-green-500 mb-6" />

                <h1 className="text-2xl font-bold text-gray-900 mb-2">Tudo Certo!</h1>

                <p className="text-gray-600 text-lg">
                    {message}
                </p>

                <p className="text-sm text-gray-400 mt-8">
                    Você já pode fechar esta tela e voltar ao seu aplicativo.
                </p>
            </div>
        </div>
    );
}
