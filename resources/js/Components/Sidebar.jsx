import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import {
    LayoutDashboard,
    HeartHandshake,
    Search,
    CalendarCheck,
} from 'lucide-react';

export default function Sidebar({ user, collapsed = false }) {
    const isVolunteer = user.profile_type === 'volunteer';

    const menuItems = [
        {
            name: 'Painel Geral',
            href: route('dashboard'),
            icon: LayoutDashboard,
            active: route().current('dashboard'),
            show: true,
        },
        {
            name: 'Pedir Ajuda',
            href: route('requests.create'),
            icon: HeartHandshake,
            active: route().current('requests.create'),
            show: !isVolunteer,
        },
        {
            name: 'Mural de Oportunidades',
            href: route('wall.index'),
            icon: Search,
            active: route().current('wall.index'),
            show: isVolunteer,
        },
        {
            name: isVolunteer ? 'Meus Atendimentos' : 'Meus Pedidos',
            href: route('appointments.index'),
            icon: CalendarCheck,
            active: route().current('appointments.index'),
            show: true,
        },
    ];

    return (
        <aside
            className={`hidden sm:flex ${
                collapsed ? 'w-20' : 'w-64'
            } flex-col bg-card border-r border-border min-h-screen sticky top-0 transition-all duration-200`}
        >
            {/* Topo da Sidebar: Logotipo Oficial */}
            <div className="h-16 flex items-center px-5 border-b border-border shrink-0">
                <Link
                    href={route('dashboard')}
                    className="flex items-center focus:outline-none"
                >
                    {collapsed ? (
                        <ApplicationLogo
                            variant="compact"
                            className="h-9 w-9"
                        />
                    ) : (
                        <ApplicationLogo
                            variant="full"
                            className="h-10 w-auto max-w-[180px]"
                        />
                    )}
                </Link>
            </div>

            {/* Navegação Lateral */}
            <nav className="flex-1 py-6 px-3 space-y-1.5">
                {menuItems
                    .filter((item) => item.show)
                    .map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-r-lg text-sm transition-all duration-150 ${
                                    item.active
                                        ? 'bg-secondary text-primary font-semibold border-l-4 border-primary shadow-sm'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground border-l-4 border-transparent font-medium'
                                }`}
                            >
                                <Icon
                                    className={`h-5 w-5 shrink-0 ${
                                        item.active
                                            ? 'text-primary'
                                            : 'text-muted-foreground'
                                    }`}
                                />
                                {!collapsed && (
                                    <span className="truncate">
                                        {item.name}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
            </nav>
        </aside>
    );
}
