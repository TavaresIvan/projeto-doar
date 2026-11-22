import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Head, Link, useForm } from '@inertiajs/react';
import axios from 'axios';
import {
    ArrowLeft,
    Calendar,
    Clock,
    MapPin,
    MessageCircle,
    Send,
    ShieldCheck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const appointmentStatusConfig = {
    pending: { label: 'No Mural', variant: 'warning' },
    matched: { label: 'Em Atendimento', variant: 'secondary' },
    booked: { label: 'Em Atendimento', variant: 'secondary' },
    completed: { label: 'Concluído', variant: 'success' },
    canceled: { label: 'Cancelado', variant: 'critical' },
};

const getInitials = (name = '') => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const formatAddress = (address) => {
    if (!address) return null;

    const streetLine = [address.street, address.number]
        .filter(Boolean)
        .join(', ');
    const cityState = [address.city, address.state].filter(Boolean).join(' - ');
    const regionLine = [address.neighborhood, cityState]
        .filter(Boolean)
        .join(' · ');

    if (!streetLine && !regionLine) return null;

    return { streetLine, regionLine };
};

export default function Show({ auth, appointment, messages }) {
    // Identifica com quem estamos conversando para exibir no topo
    const isVolunteer = auth.user.id === appointment.volunteer_id;
    const otherPersonName = isVolunteer
        ? appointment.recipient?.name || 'Beneficiado'
        : appointment.volunteer?.name || 'Voluntário';
    const otherPersonRole = isVolunteer ? 'Beneficiado' : 'Voluntário';
    const otherPersonInitials = getInitials(otherPersonName);

    const statusKey =
        typeof appointment.status === 'object'
            ? appointment.status?.value
            : appointment.status;
    const statusInfo = appointmentStatusConfig[statusKey] || {
        label: 'Em Atendimento',
        variant: 'secondary',
    };

    const formattedAddress = formatAddress(appointment.address);
    const formattedDate = appointment.service_date
        ? new Date(appointment.service_date).toLocaleDateString('pt-BR', {
              timeZone: 'UTC',
          })
        : null;
    const formattedTime = appointment.service_time
        ? appointment.service_time.substring(0, 5)
        : null;

    // 1. Estado local para permitir a injeção em tempo real de novas mensagens via WebSocket
    const [chatMessages, setChatMessages] = useState(messages);

    // Referência para forçar o scroll para o fim da lista de mensagens
    const messagesEndRef = useRef(null);

    const { data, setData, post, processing, reset } = useForm({
        content: '',
    });

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // 2. Atualiza a lista caso o Inertia faça um refresh nos dados nativos
    useEffect(() => {
        setChatMessages(messages);
    }, [messages]);

    // Rola para baixo sempre que a lista do estado (chatMessages) for atualizada
    useEffect(() => {
        scrollToBottom();
    }, [chatMessages]);

    // 3. A MÁGICA: Conexão WebSocket com o Laravel Echo
    useEffect(() => {
        if (!window.Echo) return;

        // Escuta o canal privado do agendamento específico
        window.Echo.private(`chat.${appointment.id}`).listen(
            'MessageSent',
            (e) => {
                // Quando o Echo detecta o evento 'MessageSent', ele injeta a mensagem no array local.
                // Verificamos o user_id para não duplicar a mensagem de quem acabou de enviar.
                if (e.message.user_id !== auth.user.id) {
                    setChatMessages((prevMessages) => [
                        ...prevMessages,
                        e.message,
                    ]);
                    axios
                        .post(route('chat.read', appointment.id))
                        .catch((error) =>
                            console.error('Erro ao marcar como lida:', error)
                        );
                }
            }
        );

        // Cleanup: Fecha a conexão ao sair da tela para não gastar recursos
        return () => {
            window.Echo.leave(`chat.${appointment.id}`);
        };
    }, [appointment.id, auth.user.id]);

    const submit = (e) => {
        e.preventDefault();
        if (!data.content.trim()) return;

        post(route('chat.store', appointment.id), {
            onSuccess: () => reset('content'),
            preserveScroll: true, // Mantém a tela onde está para não piscar
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-3 min-w-0">
                    <Link
                        href={route('appointments.index')}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label="Voltar para atendimentos"
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                    <div className="min-w-0">
                        <h2 className="font-heading text-lg font-semibold text-foreground leading-tight truncate">
                            {appointment.service_name}
                        </h2>
                        <p className="text-xs text-muted-foreground truncate">
                            Chat do atendimento com{' '}
                            <span className="font-medium text-foreground">
                                {otherPersonName}
                            </span>
                        </p>
                    </div>
                </div>
            }
        >
            <Head title={`Chat - ${appointment.service_name}`} />

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-8.5rem)]">
                {/* Coluna Principal: Janela de Mensagens */}
                <section className="lg:col-span-8 flex flex-col bg-card border border-border rounded-xl shadow-sm overflow-hidden min-h-0">
                    {/* Cabeçalho Interno do Chat */}
                    <div className="flex items-center justify-between gap-3 border-b border-border bg-card px-5 py-3.5 shrink-0">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary text-sm font-semibold">
                                {otherPersonInitials}
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h3 className="font-heading text-sm sm:text-base font-semibold text-foreground truncate">
                                        {otherPersonName}
                                    </h3>
                                    <Badge variant="secondary">
                                        {otherPersonRole}
                                    </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground truncate lg:hidden">
                                    {appointment.service_name}
                                </p>
                            </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 rounded-full bg-status-success-bg px-2.5 py-1 text-xs font-medium text-status-success-text shrink-0">
                            <span className="h-2 w-2 rounded-full bg-status-success-text" />
                            <span className="hidden sm:inline">Canal ativo</span>
                        </div>
                    </div>

                    {/* Área de Mensagens */}
                    <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-background/50">
                        {chatMessages.length === 0 ? (
                            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary mb-3">
                                    <MessageCircle className="h-6 w-6" />
                                </div>
                                <p className="font-heading text-sm font-semibold text-foreground">
                                    Nenhuma mensagem ainda
                                </p>
                                <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
                                    Envie uma mensagem para combinar os detalhes
                                    do atendimento
                                </p>
                            </div>
                        ) : (
                            chatMessages.map((msg) => {
                                const isMe = msg.user_id === auth.user.id;

                                return (
                                    <div
                                        key={msg.id}
                                        className={`flex ${
                                            isMe
                                                ? 'justify-end'
                                                : 'justify-start'
                                        }`}
                                    >
                                        <div
                                            className={`max-w-[75%] px-4 py-2.5 text-sm shadow-sm ${
                                                isMe
                                                    ? 'bg-primary text-primary-foreground rounded-2xl rounded-tr-sm'
                                                    : 'bg-card border border-border text-foreground rounded-2xl rounded-tl-sm'
                                            }`}
                                        >
                                            <p className="leading-relaxed whitespace-pre-wrap break-words">
                                                {msg.content}
                                            </p>
                                            <div
                                                className={
                                                    isMe
                                                        ? 'text-[11px] opacity-80 text-right mt-1'
                                                        : 'text-[11px] text-muted-foreground mt-1'
                                                }
                                            >
                                                {new Date(
                                                    msg.created_at
                                                ).toLocaleTimeString('pt-BR', {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                        {/* Elemento invisível que serve de âncora para o scroll automático */}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Barra de Envio (Footer) */}
                    <div className="border-t border-border bg-card p-3.5 shrink-0">
                        <form
                            onSubmit={submit}
                            className="flex items-center gap-2.5"
                        >
                            <Input
                                type="text"
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                                placeholder="Digite sua mensagem..."
                                autoComplete="off"
                                className="h-10 flex-1 rounded-full bg-muted/60 border-border px-4 focus:border-primary focus:ring-ring"
                            />
                            <Button
                                type="submit"
                                variant="default"
                                size="icon"
                                disabled={processing || !data.content.trim()}
                                className="h-10 w-10 rounded-full shrink-0"
                                aria-label="Enviar mensagem"
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </div>
                </section>

                {/* Coluna Lateral: Resumo do Atendimento */}
                <aside className="hidden lg:flex lg:col-span-4 flex-col gap-4 min-h-0 overflow-y-auto">
                    <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Resumo do Atendimento
                            </span>
                            <Badge variant={statusInfo.variant}>
                                {statusInfo.label}
                            </Badge>
                        </div>

                        <div>
                            <h3 className="font-heading text-base font-bold text-foreground leading-snug">
                                {appointment.service_name}
                            </h3>
                            {appointment.category?.name && (
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Categoria: {appointment.category.name}
                                </p>
                            )}
                        </div>

                        <Separator />

                        <div className="space-y-3 text-sm">
                            {/* Localização */}
                            <div className="flex items-start gap-2.5">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Localização
                                    </p>
                                    {formattedAddress ? (
                                        <>
                                            {formattedAddress.streetLine && (
                                                <p className="text-sm font-medium text-foreground leading-snug">
                                                    {formattedAddress.streetLine}
                                                </p>
                                            )}
                                            {formattedAddress.regionLine && (
                                                <p className="text-xs text-muted-foreground">
                                                    {formattedAddress.regionLine}
                                                </p>
                                            )}
                                        </>
                                    ) : (
                                        <p className="text-sm text-muted-foreground italic">
                                            A combinar pelo chat
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Data agendada */}
                            <div className="flex items-start gap-2.5">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Data Agendada
                                    </p>
                                    <p
                                        className={
                                            formattedDate
                                                ? 'text-sm font-medium text-foreground'
                                                : 'text-sm text-muted-foreground italic'
                                        }
                                    >
                                        {formattedDate || 'A combinar'}
                                    </p>
                                </div>
                            </div>

                            {/* Horário agendado */}
                            <div className="flex items-start gap-2.5">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Horário
                                    </p>
                                    <p
                                        className={
                                            formattedTime
                                                ? 'text-sm font-medium text-foreground'
                                                : 'text-sm text-muted-foreground italic'
                                        }
                                    >
                                        {formattedTime || 'A combinar'}
                                        {appointment.estimated_hours
                                            ? ` · Est. ${appointment.estimated_hours}h`
                                            : ''}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Bloco informativo de boa convivência e combinação segura */}
                        <div className="bg-secondary/60 border border-primary/15 rounded-lg p-3.5 text-xs text-muted-foreground space-y-1.5">
                            <div className="flex items-center gap-1.5 font-semibold text-primary">
                                <ShieldCheck className="h-4 w-4 shrink-0" />
                                <span>Combinação segura e respeitosa</span>
                            </div>
                            <p className="leading-relaxed">
                                Alinhe data, horário e ponto de encontro
                                diretamente por este chat. Mantenha uma
                                comunicação cordial e evite compartilhar dados
                                pessoais sensíveis desnecessários.
                            </p>
                        </div>
                    </div>
                </aside>
            </div>
        </AuthenticatedLayout>
    );
}