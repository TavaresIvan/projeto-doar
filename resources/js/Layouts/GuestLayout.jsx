import ApplicationLogo from '@/Components/ApplicationLogo';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';

const brandHighlights = [
    {
        icon: ShieldCheck,
        title: 'Ambiente confiável',
        description:
            'Perfis identificados e histórico transparente de atendimentos.',
    },
    {
        icon: HeartHandshake,
        title: 'Comunidade solidária',
        description:
            'Voluntários e beneficiados conectados de forma simples e direta.',
    },
    {
        icon: MapPin,
        title: 'Impacto local',
        description:
            'Pedidos organizados por proximidade para fortalecer sua região.',
    },
];

const maxWidthClasses = {
    md: 'max-w-md',
    lg: 'max-w-lg',
};

export default function GuestLayout({ children, maxWidth = 'md' }) {
    const containerMaxWidth = maxWidthClasses[maxWidth] || maxWidthClasses.md;

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background">
            {/* Coluna Esquerda: Painel de Marca */}
            <aside className="hidden lg:flex lg:col-span-5 relative overflow-hidden flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-900 to-primary/95 p-10 xl:p-12 text-white">
                {/* Overlay geométrico discreto */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)',
                        backgroundSize: '24px 24px',
                    }}
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-warm-accent/20 blur-3xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-primary/40 blur-3xl"
                />

                {/* Topo: Logotipo em container branco suave */}
                <div className="relative z-10">
                    <Link
                        href="/"
                        className="inline-flex w-fit items-center rounded-xl bg-white/95 px-4 py-2.5 shadow-sm ring-1 ring-white/20 backdrop-blur-sm transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                    >
                        <ApplicationLogo
                            variant="full"
                            className="h-9 w-auto"
                        />
                    </Link>
                </div>

                {/* Centro: Headline e Subtítulo */}
                <div className="relative z-10 my-auto py-8 max-w-md">
                    <h1 className="font-heading text-3xl font-bold text-white leading-tight">
                        Conectando quem precisa de apoio a quem transforma
                        realidades.
                    </h1>
                    <p className="mt-4 text-sm xl:text-base leading-relaxed text-slate-300">
                        Uma rede solidária pensada para aproximar cidadãos e
                        voluntários com transparência, agilidade e cuidado
                        humano.
                    </p>
                </div>

                {/* Base: 3 destaques rápidos */}
                <div className="relative z-10 space-y-3.5 border-t border-white/10 pt-6">
                    {brandHighlights.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="flex items-start gap-3"
                            >
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-200 ring-1 ring-white/10">
                                    <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold leading-snug text-white">
                                        {item.title}
                                    </p>
                                    <p className="text-xs leading-relaxed text-slate-300/90">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </aside>

            {/* Coluna Direita: Área do Formulário */}
            <main className="col-span-1 lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-10">
                {/* Logo centralizado em telas mobile */}
                <div className="mb-6 flex justify-center lg:hidden">
                    <Link
                        href="/"
                        className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
                    >
                        <ApplicationLogo
                            variant="full"
                            className="h-11 w-auto"
                        />
                    </Link>
                </div>

                <div
                    className={cn(
                        'w-full bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm',
                        containerMaxWidth
                    )}
                >
                    {children}
                </div>
            </main>
        </div>
    );
}
