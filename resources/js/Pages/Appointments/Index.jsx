import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    Calendar,
    Clock,
    MapPin,
    Trash2,
    RefreshCw,
    CheckCircle,
    SquareCheckBig,
    CalendarPlus,
    MessageCircle,
    QrCode,
    Search,
    Plus,
    MoreHorizontal,
    HeartHandshake,
    Stethoscope,
    Scale,
    GraduationCap,
    Wrench,
    Laptop,
    ShoppingBag,
    Car,
    Home,
    BookOpen,
    Sparkles,
    Inbox,
} from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import RatingModal from '@/Components/RatingModal';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export default function Index({ auth, appointments, status }) {
    const isVolunteer = auth.user.profile_type === 'volunteer';

    const [localAppointments, setLocalAppointments] = useState(appointments);
    const [qrCodeAppointment, setQrCodeAppointment] = useState(null);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [schedulingAppointment, setSchedulingAppointment] = useState(null);
    const [openMenuId, setOpenMenuId] = useState(null);

    // Estados locais para busca e filtro rápido de status
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        setLocalAppointments(appointments);
    }, [appointments]);

    // Fecha o menu dropdown contextual ao clicar fora
    useEffect(() => {
        const handleClickOutside = () => setOpenMenuId(null);
        if (openMenuId !== null) {
            window.addEventListener('click', handleClickOutside);
        }
        return () => window.removeEventListener('click', handleClickOutside);
    }, [openMenuId]);

    // Ouve as mensagens via WebSocket
    useEffect(() => {
        const activeIds = appointments
            .filter(
                (item) =>
                    item.status === 'matched' ||
                    item.status?.value === 'matched'
            )
            .map((item) => item.id);

        activeIds.forEach((id) => {
            window.Echo.private(`chat.${id}`).listen('MessageSent', (e) => {
                if (e.message.user_id !== auth.user.id) {
                    setLocalAppointments((prev) =>
                        prev.map((app) => {
                            if (app.id === id) {
                                return {
                                    ...app,
                                    unread_messages_count:
                                        (app.unread_messages_count || 0) + 1,
                                };
                            }
                            return app;
                        })
                    );
                }
            });
        });

        return () => {
            activeIds.forEach((id) => window.Echo.leave(`chat.${id}`));
        };
    }, [appointments, auth.user.id]);

    // Formulário para enviar a nova data e hora
    const { data, setData, patch, processing, errors, reset, clearErrors } =
        useForm({
            service_date: '',
            service_time: '',
        });

    const handleCancel = (id) => {
        setOpenMenuId(null);
        if (confirm('Deseja realmente cancelar esta solicitação?')) {
            router.patch(route('appointments.cancel', id));
        }
    };

    const handleReactivate = (id) => {
        setOpenMenuId(null);
        router.patch(route('appointments.reactivate', id));
    };

    // Abre o modal e limpa sujeiras de tentativas anteriores
    const openScheduleModal = (appointment) => {
        setOpenMenuId(null);
        clearErrors();
        reset();
        setSchedulingAppointment(appointment);
    };

    // Dispara a requisição para o backend
    const submitSchedule = (e) => {
        e.preventDefault();
        patch(route('appointments.schedule', schedulingAppointment.id), {
            onSuccess: () => setSchedulingAppointment(null),
        });
    };

    // Normaliza o valor do status (string ou enum object)
    const getStatusKey = (item) =>
        typeof item.status === 'object' ? item.status?.value : item.status;

    // Mapeamento semântico de status para o componente <Badge>
    const appointmentStatusConfig = {
        pending: { label: 'No Mural', variant: 'warning' },
        matched: { label: 'Em Atendimento', variant: 'secondary' },
        booked: { label: 'Em Atendimento', variant: 'secondary' },
        completed: { label: 'Concluído', variant: 'success' },
        canceled: { label: 'Cancelado', variant: 'critical' },
    };

    // Seleciona um ícone contextual variado baseado no título/categoria/ID do pedido
    const getCategoryIcon = (item) => {
        const text = `${item.service_name || ''} ${item.category?.name || ''}`.toLowerCase();
        if (
            text.includes('saúde') ||
            text.includes('médic') ||
            text.includes('psic') ||
            text.includes('enferm') ||
            text.includes('consulta') ||
            text.includes('remédio') ||
            text.includes('terapia')
        ) {
            return Stethoscope;
        }
        if (
            text.includes('jurídic') ||
            text.includes('advog') ||
            text.includes('lei') ||
            text.includes('document') ||
            text.includes('inss')
        ) {
            return Scale;
        }
        if (
            text.includes('aula') ||
            text.includes('educa') ||
            text.includes('reforço') ||
            text.includes('curso') ||
            text.includes('inglês') ||
            text.includes('matemática') ||
            text.includes('estudo') ||
            text.includes('leitura')
        ) {
            return GraduationCap;
        }
        if (
            text.includes('elétric') ||
            text.includes('hidráulic') ||
            text.includes('reparo') ||
            text.includes('manuten') ||
            text.includes('conserto') ||
            text.includes('encanamento') ||
            text.includes('pintura') ||
            text.includes('torneira') ||
            text.includes('chuveiro')
        ) {
            return Wrench;
        }
        if (
            text.includes('computador') ||
            text.includes('tecnolog') ||
            text.includes('internet') ||
            text.includes('informática') ||
            text.includes('celular') ||
            text.includes('notebook') ||
            text.includes('formata')
        ) {
            return Laptop;
        }
        if (
            text.includes('compra') ||
            text.includes('mercado') ||
            text.includes('cesta') ||
            text.includes('alimento') ||
            text.includes('feira')
        ) {
            return ShoppingBag;
        }
        if (
            text.includes('transporte') ||
            text.includes('carona') ||
            text.includes('mudança') ||
            text.includes('frete') ||
            text.includes('levar')
        ) {
            return Car;
        }
        if (
            text.includes('casa') ||
            text.includes('limpeza') ||
            text.includes('jardim') ||
            text.includes('doméstic') ||
            text.includes('organiza')
        ) {
            return Home;
        }

        // Fallback variado por categoria/id para evitar repetição idêntica na lista
        const fallbackIcons = [
            HeartHandshake,
            BookOpen,
            Sparkles,
            Wrench,
            Stethoscope,
            GraduationCap,
        ];
        const seed = Number(item.category_id || item.id || 0);
        return fallbackIcons[seed % fallbackIcons.length];
    };

    // Extrai as iniciais de um nome (ex: "Maria Silva" -> "MS")
    const getInitials = (name) => {
        if (!name) return '??';
        const parts = name.trim().split(/\s+/);
        if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    // Abas de filtro rápido
    const filterTabs = [
        { id: 'all', label: 'Todos' },
        { id: 'pending', label: 'No Mural' },
        { id: 'matched', label: 'Em Atendimento' },
        { id: 'completed', label: 'Concluídos' },
    ];

    // Lista filtrada reativamente por busca e status
    const filteredAppointments = useMemo(() => {
        return localAppointments.filter((item) => {
            const itemStatus = getStatusKey(item);

            const matchesStatus =
                statusFilter === 'all' ||
                (statusFilter === 'matched'
                    ? itemStatus === 'matched' || itemStatus === 'booked'
                    : itemStatus === statusFilter);

            const query = searchQuery.trim().toLowerCase();
            if (!query) return matchesStatus;

            const title = (item.service_name || '').toLowerCase();
            const city = (item.address?.city || '').toLowerCase();
            const state = (item.address?.state || '').toLowerCase();
            const location = `${city}, ${state} ${city} - ${state}`;

            const matchesSearch =
                title.includes(query) ||
                city.includes(query) ||
                state.includes(query) ||
                location.includes(query);

            return matchesStatus && matchesSearch;
        });
    }, [localAppointments, searchQuery, statusFilter]);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-heading font-semibold text-xl text-foreground leading-tight">
                    Meus Pedidos
                </h2>
            }
        >
            <Head title="Meus Pedidos" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* Feedback de Status (Flash Message) */}
                    {status && (
                        <div className="p-4 bg-status-success-bg text-status-success-text border border-border rounded-lg shadow-sm text-sm font-medium flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 shrink-0" />
                            <span>{status}</span>
                        </div>
                    )}

                    {/* Barra de Ações Superior (Toolbar) */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-card border border-border rounded-lg p-3 shadow-sm">
                        {/* Esquerda: Busca + Filtros Rápidos por Status */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                            <div className="relative w-full sm:w-72">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                                <Input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Buscar por título ou local..."
                                    className="pl-9 bg-background"
                                />
                            </div>

                            <div className="flex items-center gap-1 bg-muted p-1 rounded-md overflow-x-auto">
                                {filterTabs.map((tab) => {
                                    const isActive = statusFilter === tab.id;
                                    return (
                                        <Button
                                            key={tab.id}
                                            type="button"
                                            size="sm"
                                            variant={
                                                isActive ? 'default' : 'ghost'
                                            }
                                            onClick={() =>
                                                setStatusFilter(tab.id)
                                            }
                                            className={
                                                isActive
                                                    ? 'h-7 px-3 text-xs shadow-sm'
                                                    : 'h-7 px-3 text-xs text-muted-foreground hover:text-foreground'
                                            }
                                        >
                                            {tab.label}
                                        </Button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Direita: CTA Principal */}
                        <div className="flex items-center justify-end shrink-0">
                            {!isVolunteer ? (
                                <Button asChild variant="default">
                                    <Link href={route('requests.create')}>
                                        + Nova Solicitação
                                    </Link>
                                </Button>
                            ) : (
                                <Button asChild variant="default">
                                    <Link href={route('wall.index')}>
                                        Ver Mural de Oportunidades
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Lista de Cards Horizontais (1 por linha) */}
                    {filteredAppointments.length > 0 ? (
                        <div className="flex flex-col gap-3">
                            {filteredAppointments.map((item) => {
                                const itemStatus = getStatusKey(item);
                                const statusInfo = appointmentStatusConfig[
                                    itemStatus
                                ] || {
                                    label: 'Desconhecido',
                                    variant: 'outline',
                                };
                                const CategoryIcon = getCategoryIcon(item);
                                const canCancel =
                                    itemStatus !== 'canceled' &&
                                    itemStatus !== 'completed';
                                const canReactivate = itemStatus === 'canceled';
                                const canShowQr =
                                    itemStatus === 'matched' &&
                                    item.service_date &&
                                    !isVolunteer;
                                const canSchedule = itemStatus === 'matched';

                                return (
                                    <div
                                        key={item.id}
                                        className="bg-card border border-border rounded-lg p-4 shadow-sm hover:shadow-md hover:border-primary/40 transition-all"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                                            {/* Bloco 1: Pedido & Local */}
                                            <div className="md:col-span-4 flex items-start sm:items-center gap-3.5 min-w-0">
                                                <div className="bg-secondary text-secondary-foreground p-2.5 rounded-lg shrink-0">
                                                    <CategoryIcon className="h-5 w-5" />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <h3 className="font-heading font-semibold text-foreground text-base truncate">
                                                        {item.service_name}
                                                    </h3>
                                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                                                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                                                        <span className="truncate">
                                                            {item.address?.city
                                                                ? `${item.address.city}, ${item.address.state}`
                                                                : 'Local não informado'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Bloco 2: Status */}
                                            <div className="md:col-span-2 flex flex-col items-start gap-1">
                                                <span className="text-xs text-muted-foreground">
                                                    Status
                                                </span>
                                                <Badge
                                                    variant={statusInfo.variant}
                                                >
                                                    {statusInfo.label}
                                                </Badge>
                                            </div>

                                            {/* Bloco 3: Agendamento */}
                                            <div className="md:col-span-2 flex flex-col items-start gap-1">
                                                <span className="text-xs text-muted-foreground">
                                                    Data e Horário
                                                </span>
                                                {item.service_date ||
                                                item.service_time ? (
                                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground font-medium">
                                                        {item.service_date && (
                                                            <span className="inline-flex items-center gap-1.5">
                                                                <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                                                                {new Date(
                                                                    item.service_date
                                                                ).toLocaleDateString(
                                                                    'pt-BR',
                                                                    {
                                                                        timeZone:
                                                                            'UTC',
                                                                    }
                                                                )}
                                                            </span>
                                                        )}
                                                        {item.service_time && (
                                                            <span className="inline-flex items-center gap-1">
                                                                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                                                {item.service_time.substring(
                                                                    0,
                                                                    5
                                                                )}
                                                            </span>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground italic">
                                                        <Calendar className="h-3.5 w-3.5" />
                                                        <span>A combinar</span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Bloco 4: Voluntário (ou Beneficiado na visão de voluntário) */}
                                            <div className="md:col-span-2 flex flex-col items-start gap-1 min-w-0">
                                                <span className="text-xs text-muted-foreground">
                                                    {isVolunteer
                                                        ? 'Beneficiado'
                                                        : 'Voluntário'}
                                                </span>
                                                {isVolunteer ? (
                                                    item.recipient ? (
                                                        <div className="flex items-center gap-2 min-w-0">
                                                            <div className="h-6 w-6 rounded-full bg-secondary text-primary text-xs font-semibold flex items-center justify-center shrink-0">
                                                                {getInitials(
                                                                    item
                                                                        .recipient
                                                                        .name
                                                                )}
                                                            </div>
                                                            <span className="text-sm font-medium text-foreground truncate">
                                                                {
                                                                    item
                                                                        .recipient
                                                                        .name
                                                                }
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-xs text-muted-foreground italic">
                                                            Não vinculado
                                                        </span>
                                                    )
                                                ) : item.volunteer ? (
                                                    <div className="flex items-center gap-2 min-w-0">
                                                        <div className="h-6 w-6 rounded-full bg-secondary text-primary text-xs font-semibold flex items-center justify-center shrink-0">
                                                            {getInitials(
                                                                item.volunteer
                                                                    .name
                                                            )}
                                                        </div>
                                                        <span className="text-sm font-medium text-foreground truncate">
                                                            {
                                                                item.volunteer
                                                                    .name
                                                            }
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs font-medium text-warm-accent italic">
                                                        Aguardando voluntário...
                                                    </span>
                                                )}
                                            </div>

                                            {/* Bloco 5: Ações */}
                                            <div className="md:col-span-2 flex items-center justify-end gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-border">
                                                {/* Ação Principal Contextual: Abrir Chat */}
                                                {itemStatus === 'matched' && (
                                                    <Button
                                                        asChild
                                                        variant="secondary"
                                                        size="sm"
                                                    >
                                                        <Link
                                                            href={route(
                                                                'chat.show',
                                                                item.id
                                                            )}
                                                        >
                                                            <MessageCircle className="h-4 w-4" />
                                                            <span>
                                                                Abrir Chat
                                                            </span>
                                                            {item.unread_messages_count >
                                                                0 && (
                                                                <Badge
                                                                    variant="critical"
                                                                    className="ml-1 px-1.5 py-0 text-[10px]"
                                                                >
                                                                    {
                                                                        item.unread_messages_count
                                                                    }
                                                                </Badge>
                                                            )}
                                                        </Link>
                                                    </Button>
                                                )}

                                                {/* Ação Principal Contextual: Avaliar Serviço */}
                                                {itemStatus === 'completed' &&
                                                    !item.user_has_rated && (
                                                        <Button
                                                            type="button"
                                                            variant="default"
                                                            size="sm"
                                                            onClick={() =>
                                                                setSelectedAppointment(
                                                                    item
                                                                )
                                                            }
                                                        >
                                                            <CheckCircle className="h-4 w-4" />
                                                            <span>
                                                                Avaliar Serviço
                                                            </span>
                                                        </Button>
                                                    )}

                                                {/* Indicador de Serviço Avaliado */}
                                                {item.user_has_rated && (
                                                    <Badge
                                                        variant="success"
                                                        className="gap-1 py-1 px-2.5"
                                                    >
                                                        <SquareCheckBig className="h-3.5 w-3.5" />
                                                        <span>Avaliado</span>
                                                    </Badge>
                                                )}

                                                {/* Ação Principal Contextual: Reativar quando cancelado */}
                                                {canReactivate && (
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleReactivate(
                                                                item.id
                                                            )
                                                        }
                                                    >
                                                        <RefreshCw className="h-3.5 w-3.5" />
                                                        <span>Reativar</span>
                                                    </Button>
                                                )}

                                                {/* Menu Discreto (...) para Ações Secundárias e Cancelar Pedido */}
                                                {(canCancel ||
                                                    canShowQr ||
                                                    canSchedule) && (
                                                    <div
                                                        className="relative"
                                                        onClick={(e) =>
                                                            e.stopPropagation()
                                                        }
                                                    >
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                                            onClick={() =>
                                                                setOpenMenuId(
                                                                    openMenuId ===
                                                                        item.id
                                                                        ? null
                                                                        : item.id
                                                                )
                                                            }
                                                            aria-label="Mais opções"
                                                        >
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>

                                                        {openMenuId ===
                                                            item.id && (
                                                            <div className="absolute right-0 mt-1 w-52 rounded-lg bg-popover text-popover-foreground border border-border shadow-md z-30 py-1">
                                                                {canShowQr && (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setOpenMenuId(
                                                                                null
                                                                            );
                                                                            setQrCodeAppointment(
                                                                                item
                                                                            );
                                                                        }}
                                                                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left"
                                                                    >
                                                                        <QrCode className="h-4 w-4 text-primary" />
                                                                        <span>
                                                                            Exibir
                                                                            Código
                                                                            de
                                                                            Check-in
                                                                        </span>
                                                                    </button>
                                                                )}

                                                                {canSchedule && (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            openScheduleModal(
                                                                                item
                                                                            )
                                                                        }
                                                                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left"
                                                                    >
                                                                        <CalendarPlus className="h-4 w-4 text-primary" />
                                                                        <span>
                                                                            Combinar
                                                                            Data
                                                                            e
                                                                            Horário
                                                                        </span>
                                                                    </button>
                                                                )}

                                                                {(canShowQr ||
                                                                    canSchedule) &&
                                                                    canCancel && (
                                                                        <Separator className="my-1" />
                                                                    )}

                                                                {canCancel && (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            handleCancel(
                                                                                item.id
                                                                            )
                                                                        }
                                                                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-status-critical-text hover:bg-status-critical-bg transition-colors text-left"
                                                                    >
                                                                        <Trash2 className="h-4 w-4" />
                                                                        <span>
                                                                            Cancelar
                                                                            Pedido
                                                                        </span>
                                                                    </button>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        /* Estado Vazio (Empty State) */
                        <div className="bg-card border border-dashed border-border rounded-lg p-12 text-center flex flex-col items-center justify-center">
                            <div className="bg-muted text-muted-foreground p-3 rounded-full mb-3">
                                <Inbox className="h-6 w-6" />
                            </div>
                            {localAppointments.length === 0 ? (
                                <>
                                    <h3 className="font-heading font-semibold text-base text-foreground">
                                        Nenhum pedido registrado ainda
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1 max-w-md mb-5">
                                        {!isVolunteer
                                            ? 'Você ainda não cadastrou nenhuma solicitação de auxílio. Crie seu primeiro pedido para conectarmos você a um voluntário.'
                                            : 'Você ainda não assumiu nenhum atendimento. Explore o mural para encontrar pessoas que precisam do seu apoio.'}
                                    </p>
                                    {!isVolunteer ? (
                                        <Button asChild variant="default">
                                            <Link
                                                href={route('requests.create')}
                                            >
                                                + Nova Solicitação
                                            </Link>
                                        </Button>
                                    ) : (
                                        <Button asChild variant="default">
                                            <Link href={route('wall.index')}>
                                                Explore o Mural de Oportunidades
                                            </Link>
                                        </Button>
                                    )}
                                </>
                            ) : (
                                <>
                                    <h3 className="font-heading font-semibold text-base text-foreground">
                                        Nenhum pedido encontrado
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1 max-w-md mb-5">
                                        Não encontramos solicitações que
                                        correspondam aos filtros ou termos
                                        buscados.
                                    </p>
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => {
                                            setSearchQuery('');
                                            setStatusFilter('all');
                                        }}
                                    >
                                        Limpar filtros
                                    </Button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {selectedAppointment && (
                <RatingModal
                    appointment={selectedAppointment}
                    onClose={() => setSelectedAppointment(null)}
                />
            )}

            {/* Modal de Agendamento */}
            <Modal
                show={schedulingAppointment !== null}
                onClose={() => setSchedulingAppointment(null)}
            >
                <form
                    onSubmit={submitSchedule}
                    className="p-6 bg-card text-card-foreground"
                >
                    <h2 className="text-lg font-heading font-bold text-foreground mb-2">
                        Combinar Data e Horário
                    </h2>
                    <p className="text-sm text-muted-foreground mb-6">
                        Confirme os dados que você e o outro usuário combinaram
                        pelo chat ou telefone.
                    </p>

                    <div className="space-y-4">
                        <div>
                            <InputLabel
                                htmlFor="service_date"
                                value="Data do Serviço"
                            />
                            <TextInput
                                id="service_date"
                                type="date"
                                className="mt-1 block w-full"
                                value={data.service_date}
                                onChange={(e) =>
                                    setData('service_date', e.target.value)
                                }
                                required
                            />
                            <InputError
                                message={errors.service_date}
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <InputLabel
                                htmlFor="service_time"
                                value="Horário Estimado"
                            />
                            <TextInput
                                id="service_time"
                                type="time"
                                className="mt-1 block w-full"
                                value={data.service_time}
                                onChange={(e) =>
                                    setData('service_time', e.target.value)
                                }
                                required
                            />
                            <InputError
                                message={errors.service_time}
                                className="mt-2"
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setSchedulingAppointment(null)}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            variant="default"
                            disabled={processing}
                        >
                            Confirmar
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Modal do QR Code */}
            <Modal
                show={qrCodeAppointment !== null}
                onClose={() => setQrCodeAppointment(null)}
            >
                <div className="p-8 flex flex-col items-center text-center bg-card text-card-foreground">
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-2">
                        Código de Check-in
                    </h2>
                    <p className="text-sm text-muted-foreground mb-8">
                        Mostre este código para o voluntário{' '}
                        <b className="text-foreground">
                            {qrCodeAppointment?.volunteer?.name}
                        </b>{' '}
                        quando ele chegar no local.
                    </p>

                    <div className="bg-card p-4 rounded-xl shadow-sm border border-border">
                        {qrCodeAppointment && (
                            <QRCodeSVG
                                value={qrCodeAppointment.checkin_url}
                                size={250}
                                level={'H'}
                                includeMargin={true}
                            />
                        )}
                    </div>

                    <div className="mt-8 w-full flex justify-end">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => setQrCodeAppointment(null)}
                        >
                            Fechar
                        </Button>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
