import { useForm } from '@inertiajs/react';
import { Star } from 'lucide-react';
import PrimaryButton from '@/Components/PrimaryButton'; // Verifique o @
import SecondaryButton from '@/Components/SecondaryButton'; // Verifique o @

// O segredo está aqui: EXPORT DEFAULT
export default function RatingModal({ appointment, onClose }) {
    const { data, setData, post, processing, reset } = useForm({
        appointment_id: appointment.id,
        stars: 5,
        comment: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('ratings.store'), {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
                <h2 className="text-2xl font-bold mb-2">Avaliar Serviço</h2>
                <p className="text-gray-600 mb-6">Como foi sua experiência com "{appointment.service_name}"?</p>

                <form onSubmit={submit}>
                    <div className="flex gap-2 mb-6 justify-center">
                        {[1, 2, 3, 4, 5].map((num) => (
                            <button key={num} type="button" onClick={() => setData('stars', num)}>
                                <Star
                                    size={32}
                                    fill={data.stars >= num ? "#EAB308" : "none"}
                                    className={data.stars >= num ? "text-yellow-500" : "text-gray-300"}
                                />
                            </button>
                        ))}
                    </div>

                    <textarea
                        className="w-full rounded-2xl border-gray-200 mb-4 h-32 focus:border-blue-500 focus:ring-blue-500"
                        placeholder="Deixe um comentário (opcional)..."
                        value={data.comment}
                        onChange={(e) => setData('comment', e.target.value)}
                    />

                    <div className="flex justify-end gap-3">
                        <SecondaryButton type="button" onClick={onClose}>Cancelar</SecondaryButton>
                        <PrimaryButton disabled={processing}>Enviar Avaliação</PrimaryButton>
                    </div>
                </form>
            </div>
        </div>
    );
}
