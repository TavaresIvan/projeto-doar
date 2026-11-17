import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import {
    Calendar,
    Clock,
    Star,
    HeartHandshake,
    Plus,
    ChevronRight,
    CalendarCheck,
    Search,
    Users,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Dashboard({ auth, stats }) {
    const isVolunteer = auth.user.profile_type === 'volunteer';

    // Formatação padrão Brasil [14/01/2026 às 20:00]
    const formatDateTime = (date, time) => {
        if (!date || !time) return '';
        const d = new Date(date).toLocaleDateString('pt-BR', {
            timeZone: 'UTC',
        });
        const t = time.substring(0, 5);
        return `${d} às ${t}`;
    };

    const profile_type = [
        { value: 'volunteer', label: 'Voluntário' },
        { value: 'recipient', label: 'Beneficiado' },
        { value: 'admin', label: 'Administrador' },
    ];

    const currentProfileLabel =
        profile_type.find((type) => type.value === auth.user.profile_type)
            ?.label || 'Desconhecido';

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-heading font-semibold text-xl text-foreground leading-tight">
                    Painel Geral
                </h2>
            }
        >
            <Head title="Painel Geral" />

            <div className="py-4">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-5">
                    {/* 1. Header / Banner de Boas-Vindas Acionável */}
                    <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card border border-border rounded-xl p-6 shadow-sm">
                        <div className="space-y-1">
                            <h3 className="font-heading text-xl font-bold text-foreground">
                                Bem-vindo, {auth.user.name}!
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                                <span>Você está conectado com o perfil</span>
                                <Badge variant="secondary">
                                    {currentProfileLabel}
                                </Badge>
                            </div>
                        </div>

                        <div className="flex items-center shrink-0">
                            {!isVolunteer ? (
                                <Button asChild variant="default">
                                    <Link href={route('requests.create')}>
                                        <Plus className="h-4 w-4" />
                                        <span>Pedir Ajuda</span>
                                    </Link>
                                </Button>
                            ) : (
                                <Button asChild variant="default">
                                    <Link href={route('wall.index')}>
                                        <Plus className="h-4 w-4" />
                                        <span>Explorar Mural</span>
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </Card>

                    {/* 2. Grid de KPIs Principais (3 Colunas Equilibradas) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {/* KPI 1: Agendas Criadas */}
                        <Card className="bg-card border border-border rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Agendas Criadas
                                </span>
                                <div className="p-2 rounded-lg bg-secondary text-primary shrink-0">
                                    <Calendar className="h-5 w-5" />
                                </div>
                            </div>
                            <p className="font-heading text-3xl font-bold text-foreground tabular-nums mt-2">
                                {stats.total_agendas}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Total de solicitações feitas
                            </p>
                        </Card>

                        {/* KPI 2: Agendamentos Ativos */}
                        <Card className="bg-card border border-border rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Agendamentos Ativos
                                </span>
                                <div className="p-2 rounded-lg bg-status-success-bg text-status-success-text shrink-0">
                                    <Clock className="h-5 w-5" />
                                </div>
                            </div>
                            <p className="font-heading text-3xl font-bold text-foreground tabular-nums mt-2">
                                {stats.total_booked}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Aguardando ou em atendimento
                            </p>
                        </Card>

                        {/* KPI 3: Avaliação Média */}
                        <Card className="bg-card border border-border rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Avaliação Média
                                </span>
                                <div className="p-2 rounded-lg bg-status-warning-bg text-warm-accent shrink-0">
                                    <Star className="h-5 w-5" />
                                </div>
                            </div>
                            <p className="font-heading text-3xl font-bold text-foreground tabular-nums mt-2">
                                5.0
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Baseado em feedbacks
                            </p>
                        </Card>
                    </div>

                    {/* 3. Seção Inferior em Grid Assimétrico (7 / 5 colunas) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        {/* Coluna Esquerda (lg:col-span-7) — Meu Impacto na Comunidade */}
                        <Card className="lg:col-span-7 bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 rounded-lg bg-status-warning-bg text-warm-accent shrink-0 mt-0.5">
                                        <HeartHandshake className="h-5 w-5 text-warm-accent" />
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-base font-semibold text-foreground">
                                            Meu Impacto na Comunidade
                                        </h3>
                                        <p className="text-sm text-muted-foreground mt-0.5">
                                            Acompanhe o alcance social gerado
                                            através das conexões concluídas na
                                            plataforma.
                                        </p>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                    <div className="bg-muted/60 border border-border/60 rounded-lg p-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                                Tempo Total Doado
                                            </span>
                                            <Clock className="h-4 w-4 text-primary shrink-0" />
                                        </div>
                                        <p className="text-2xl font-heading font-bold text-foreground tabular-nums mt-2">
                                            {stats.impact_hours}h
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Baseado em atendimentos concluídos
                                        </p>
                                    </div>

                                    <div className="bg-muted/60 border border-border/60 rounded-lg p-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                                Pessoas Alcançadas
                                            </span>
                                            <Users className="h-4 w-4 text-status-success-text shrink-0" />
                                        </div>
                                        <p className="text-2xl font-heading font-bold text-foreground tabular-nums mt-2">
                                            {stats.people_helped}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            Beneficiados únicos atendidos
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Coluna Direita (lg:col-span-5) — Acesso Rápido / Próximos Passos */}
                        <Card className="lg:col-span-5 bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col justify-between">
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-heading text-base font-semibold text-foreground">
                                        Acesso Rápido
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-0.5">
                                        Atalhos para as principais ações do seu
                                        dia a dia.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    {!isVolunteer ? (
                                        <Link
                                            href={route('requests.create')}
                                            className="flex items-center justify-between gap-3 border border-border hover:border-primary/40 hover:bg-muted/40 rounded-lg p-3.5 transition-all group"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="p-2 rounded-lg bg-secondary text-primary shrink-0">
                                                    <HeartHandshake className="h-4 w-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-heading font-semibold text-foreground truncate">
                                                        Nova Solicitação de
                                                        Ajuda
                                                    </p>
                                                    <p className="text-xs text-muted-foreground truncate">
                                                        Publique um pedido no
                                                        mural solidário
                                                    </p>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                                        </Link>
                                    ) : (
                                        <Link
                                            href={route('wall.index')}
                                            className="flex items-center justify-between gap-3 border border-border hover:border-primary/40 hover:bg-muted/40 rounded-lg p-3.5 transition-all group"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="p-2 rounded-lg bg-secondary text-primary shrink-0">
                                                    <Search className="h-4 w-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-heading font-semibold text-foreground truncate">
                                                        Mural de Oportunidades
                                                    </p>
                                                    <p className="text-xs text-muted-foreground truncate">
                                                        Encontre pessoas que
                                                        precisam de apoio
                                                    </p>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                                        </Link>
                                    )}

                                    <Link
                                        href={route('appointments.index')}
                                        className="flex items-center justify-between gap-3 border border-border hover:border-primary/40 hover:bg-muted/40 rounded-lg p-3.5 transition-all group"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="p-2 rounded-lg bg-secondary text-primary shrink-0">
                                                <CalendarCheck className="h-4 w-4" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-heading font-semibold text-foreground truncate">
                                                    {isVolunteer
                                                        ? 'Gerenciar Meus Atendimentos'
                                                        : 'Gerenciar Meus Pedidos'}
                                                </p>
                                                <p className="text-xs text-muted-foreground truncate">
                                                    Acompanhe status, horários e
                                                    conversas
                                                </p>
                                            </div>
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                                    </Link>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* 4. Banner de Próximo Compromisso (Quando houver evento agendado) */}
                    {stats.next_event && (
                        <Card className="bg-primary text-primary-foreground border-transparent rounded-xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-1">
                                <span className="text-xs font-semibold uppercase tracking-wider opacity-85">
                                    Próximo Compromisso
                                </span>
                                <h2 className="text-xl font-heading font-bold">
                                    {stats.next_event.service_name}
                                </h2>
                                <p className="text-sm flex items-center gap-2 font-medium opacity-95 pt-1">
                                    <Calendar className="h-4 w-4 shrink-0" />
                                    <span>
                                        {formatDateTime(
                                            stats.next_event.service_date,
                                            stats.next_event.service_time
                                        )}
                                    </span>
                                </p>
                            </div>

                            <Button asChild variant="secondary" className="shrink-0">
                                <Link href={route('appointments.index')}>
                                    <span>Ver Detalhes</span>
                                    <ChevronRight className="h-4 w-4" />
                                </Link>
                            </Button>
                        </Card>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
