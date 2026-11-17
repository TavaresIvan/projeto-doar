import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Head, router, useForm } from '@inertiajs/react';
import { HeartHandshake, Clock, MapPin, Send } from 'lucide-react';

// Mapeamento semântico do nível de urgência para o <Badge> dinâmico
const urgencyBadgeConfig = {
    low: { label: 'Baixa', variant: 'success' },
    medium: { label: 'Média', variant: 'warning' },
    high: { label: 'Alta / Urgente', variant: 'critical' },
};

// Classes utilitárias padrão shadcn/ui para elementos <select> nativos
const selectClassName =
    'mt-1.5 flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus:border-input focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50';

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
        // Apontando para a rota de Pedidos do Cidadão
        post(route('requests.store'));
    };

    const currentUrgency =
        urgencyBadgeConfig[data.urgency_level] || urgencyBadgeConfig.medium;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-heading font-semibold text-xl text-foreground leading-tight">
                    Pedir Ajuda
                </h2>
            }
        >
            <Head title="Pedir Ajuda" />

            <div className="py-4">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-card border border-border rounded-xl shadow-sm p-5 md:p-6">
                        <form onSubmit={submit} className="space-y-4">
                            {/* SEÇÃO 1: O que você precisa? */}
                            <div className="space-y-3.5">
                                <div className="flex items-start gap-3">
                                    <div className="bg-secondary text-primary p-2 rounded-lg shrink-0 mt-0.5">
                                        <HeartHandshake className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-lg font-semibold text-foreground leading-snug">
                                            Como podemos ajudar?
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            Descreva sua necessidade. Um
                                            voluntário analisará seu pedido no
                                            Mural de Oportunidades.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                    <div className="md:col-span-7">
                                        <InputLabel
                                            htmlFor="service_name"
                                            value="Título da Necessidade"
                                        />
                                        <Input
                                            id="service_name"
                                            value={data.service_name}
                                            placeholder="Ex: Conserto de torneira, Aulas de reforço"
                                            className="mt-1.5 bg-background"
                                            onChange={(e) =>
                                                setData(
                                                    'service_name',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={errors.service_name}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>

                                    <div className="md:col-span-5">
                                        <InputLabel
                                            htmlFor="category_id"
                                            value="Categoria do Serviço"
                                        />
                                        <select
                                            id="category_id"
                                            className={selectClassName}
                                            value={data.category_id}
                                            onChange={(e) =>
                                                setData(
                                                    'category_id',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        >
                                            <option value="" disabled>
                                                Selecione uma categoria...
                                            </option>
                                            {categories.map((cat) => (
                                                <option
                                                    key={cat.id}
                                                    value={cat.id}
                                                >
                                                    {cat.name}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError
                                            message={errors.category_id}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            {/* SEÇÃO 2: Urgência e Tempo Estimado */}
                            <div className="bg-secondary/50 border border-primary/15 rounded-lg p-4 space-y-3">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-primary shrink-0" />
                                    <h4 className="text-sm text-primary font-heading font-semibold">
                                        Urgência e Tempo Estimado
                                    </h4>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <div className="flex items-center justify-between gap-2 min-h-[22px]">
                                            <InputLabel
                                                htmlFor="urgency_level"
                                                value="Nível de Urgência"
                                            />
                                            <Badge
                                                variant={currentUrgency.variant}
                                            >
                                                {currentUrgency.label}
                                            </Badge>
                                        </div>
                                        <select
                                            id="urgency_level"
                                            className={selectClassName}
                                            value={data.urgency_level}
                                            onChange={(e) =>
                                                setData(
                                                    'urgency_level',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        >
                                            <option value="low">
                                                Baixa (Pode esperar alguns dias)
                                            </option>
                                            <option value="medium">
                                                Média (Preciso em breve)
                                            </option>
                                            <option value="high">
                                                Alta (Urgente / Situação
                                                crítica)
                                            </option>
                                        </select>
                                        <InputError
                                            message={errors.urgency_level}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>

                                    <div>
                                        <div className="flex items-baseline justify-between gap-2 min-h-[22px]">
                                            <InputLabel
                                                htmlFor="estimated_hours"
                                                value="Tempo Estimado (Horas)"
                                            />
                                            <span className="text-xs text-muted-foreground font-normal truncate">
                                                Estimativa p/ o voluntário
                                            </span>
                                        </div>
                                        <Input
                                            id="estimated_hours"
                                            type="number"
                                            min="1"
                                            max="40"
                                            placeholder="Estimativa aproximada para o voluntário se programar"
                                            value={data.estimated_hours}
                                            className="mt-1.5 bg-background"
                                            onChange={(e) =>
                                                setData(
                                                    'estimated_hours',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={errors.estimated_hours}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            {/* SEÇÃO 3: Local do Serviço */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                                    <h4 className="font-heading text-sm font-semibold text-foreground">
                                        Local do Serviço
                                    </h4>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
                                    {/* Linha 1: CEP (3), Rua (7), Número (2) */}
                                    <div className="md:col-span-3">
                                        <InputLabel
                                            htmlFor="zip_code"
                                            value="CEP"
                                        />
                                        <Input
                                            id="zip_code"
                                            value={data.zip_code}
                                            placeholder="00000-000"
                                            className="mt-1.5 bg-background"
                                            onChange={(e) =>
                                                setData(
                                                    'zip_code',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={errors.zip_code}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>

                                    <div className="md:col-span-7">
                                        <InputLabel
                                            htmlFor="street"
                                            value="Rua"
                                        />
                                        <Input
                                            id="street"
                                            value={data.street}
                                            placeholder="Nome da rua ou avenida"
                                            className="mt-1.5 bg-background"
                                            onChange={(e) =>
                                                setData(
                                                    'street',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={errors.street}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <InputLabel
                                            htmlFor="number"
                                            value="Número"
                                        />
                                        <Input
                                            id="number"
                                            value={data.number}
                                            placeholder="Nº"
                                            className="mt-1.5 bg-background"
                                            onChange={(e) =>
                                                setData(
                                                    'number',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={errors.number}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>

                                    {/* Linha 2: Bairro (5), Cidade (5), Estado (UF) (2) */}
                                    <div className="md:col-span-5">
                                        <InputLabel
                                            htmlFor="neighborhood"
                                            value="Bairro"
                                        />
                                        <Input
                                            id="neighborhood"
                                            value={data.neighborhood}
                                            placeholder="Seu bairro"
                                            className="mt-1.5 bg-background"
                                            onChange={(e) =>
                                                setData(
                                                    'neighborhood',
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                        <InputError
                                            message={errors.neighborhood}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>

                                    <div className="md:col-span-5">
                                        <InputLabel
                                            htmlFor="city"
                                            value="Cidade"
                                        />
                                        <Input
                                            id="city"
                                            value={data.city}
                                            placeholder="Sua cidade"
                                            className="mt-1.5 bg-background"
                                            onChange={(e) =>
                                                setData('city', e.target.value)
                                            }
                                            required
                                        />
                                        <InputError
                                            message={errors.city}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <InputLabel
                                            htmlFor="state"
                                            value="Estado (UF)"
                                        />
                                        <Input
                                            id="state"
                                            value={data.state}
                                            placeholder="UF"
                                            className="mt-1.5 bg-background uppercase"
                                            onChange={(e) =>
                                                setData(
                                                    'state',
                                                    e.target.value.toUpperCase()
                                                )
                                            }
                                            required
                                            maxLength="2"
                                        />
                                        <InputError
                                            message={errors.state}
                                            className="mt-1 text-destructive"
                                        />
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            {/* Rodapé de Ações */}
                            <div className="flex items-center justify-end gap-3 pt-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() =>
                                        router.visit(
                                            route('appointments.index')
                                        )
                                    }
                                >
                                    Cancelar
                                </Button>
                                <Button
                                    type="submit"
                                    variant="default"
                                    disabled={processing}
                                >
                                    <Send className="h-4 w-4" />
                                    <span>Publicar Pedido de Ajuda</span>
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
