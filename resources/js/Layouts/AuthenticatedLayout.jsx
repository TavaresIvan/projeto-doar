import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import Sidebar from '@/Components/Sidebar';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const isVolunteer = user.profile_type === 'volunteer';
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            {/* 1. Menu Lateral (Sidebar Desktop) */}
            <Sidebar user={user} />

            {/* 2. Conteúdo Principal */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* 3. Barra Superior (Topbar Moderna com Backdrop Blur) */}
                <nav className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-20">
                    <div className="mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            {/* Esquerda: Símbolo compacto em telas mobile + Título da seção */}
                            <div className="flex items-center gap-3 min-w-0">
                                <Link
                                    href={route('dashboard')}
                                    className="flex sm:hidden shrink-0 items-center"
                                >
                                    <ApplicationLogo
                                        variant="compact"
                                        className="h-9 w-9"
                                    />
                                </Link>

                                {header && (
                                    <div className="truncate">{header}</div>
                                )}
                            </div>

                            {/* Direita: Menu do Usuário (Desktop) */}
                            <div className="hidden sm:ms-6 sm:flex sm:items-center">
                                <div className="relative ms-3">
                                    <Dropdown>
                                        <Dropdown.Trigger>
                                            <span className="inline-flex rounded-md">
                                                <button
                                                    type="button"
                                                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition hover:bg-muted focus:outline-none"
                                                >
                                                    <span className="h-6 w-6 rounded-full bg-secondary text-primary text-xs font-semibold flex items-center justify-center">
                                                        {user.name
                                                            ?.substring(0, 2)
                                                            .toUpperCase()}
                                                    </span>
                                                    <span>{user.name}</span>
                                                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                                </button>
                                            </span>
                                        </Dropdown.Trigger>
                                        <Dropdown.Content>
                                            <Dropdown.Link
                                                href={route('profile.edit')}
                                            >
                                                Perfil
                                            </Dropdown.Link>
                                            <Dropdown.Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                            >
                                                Sair
                                            </Dropdown.Link>
                                        </Dropdown.Content>
                                    </Dropdown>
                                </div>
                            </div>

                            {/* Botão Hamburguer (Mobile) */}
                            <div className="-me-2 flex items-center sm:hidden">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowingNavigationDropdown(
                                            (previousState) => !previousState
                                        )
                                    }
                                    className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none"
                                    aria-label="Abrir menu"
                                >
                                    {showingNavigationDropdown ? (
                                        <X className="h-6 w-6" />
                                    ) : (
                                        <Menu className="h-6 w-6" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Menu Responsivo Mobile */}
                    {showingNavigationDropdown && (
                        <div className="sm:hidden bg-card border-b border-border">
                            <div className="space-y-1 pb-3 pt-2">
                                <ResponsiveNavLink
                                    href={route('dashboard')}
                                    active={route().current('dashboard')}
                                >
                                    Painel Geral
                                </ResponsiveNavLink>
                                {!isVolunteer ? (
                                    <ResponsiveNavLink
                                        href={route('requests.create')}
                                        active={route().current(
                                            'requests.create'
                                        )}
                                    >
                                        Pedir Ajuda
                                    </ResponsiveNavLink>
                                ) : (
                                    <ResponsiveNavLink
                                        href={route('wall.index')}
                                        active={route().current('wall.index')}
                                    >
                                        Mural de Oportunidades
                                    </ResponsiveNavLink>
                                )}
                                <ResponsiveNavLink
                                    href={route('appointments.index')}
                                    active={route().current(
                                        'appointments.index'
                                    )}
                                >
                                    {isVolunteer
                                        ? 'Meus Atendimentos'
                                        : 'Meus Pedidos'}
                                </ResponsiveNavLink>
                            </div>

                            <div className="border-t border-border pb-3 pt-4">
                                <div className="px-4">
                                    <div className="text-base font-medium text-foreground">
                                        {user.name}
                                    </div>
                                    <div className="text-sm font-medium text-muted-foreground">
                                        {user.email}
                                    </div>
                                </div>

                                <div className="mt-3 space-y-1">
                                    <ResponsiveNavLink
                                        href={route('profile.edit')}
                                    >
                                        Perfil
                                    </ResponsiveNavLink>
                                    <ResponsiveNavLink
                                        method="post"
                                        href={route('logout')}
                                        as="button"
                                    >
                                        Sair
                                    </ResponsiveNavLink>
                                </div>
                            </div>
                        </div>
                    )}
                </nav>

                {/* 4. Área de Conteúdo */}
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
