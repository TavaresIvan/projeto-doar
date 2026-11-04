import { Link } from '@inertiajs/react';
import { LayoutDashboard, HeartHandshake, Search, CalendarCheck } from 'lucide-react';

export default function Sidebar({ user }) {
    // Verifica o tipo de perfil
    const isVolunteer = user.profile_type === 'volunteer';

    const menuItems = [
        {
            name: 'Painel Geral',
            href: route('dashboard'),
            icon: <LayoutDashboard size={20} />,
            active: route().current('dashboard'),
            show: true
        },
        // 1. O Cidadão pede ajuda (Logo, mostramos apenas se NÃO for voluntário)
        {
            name: 'Pedir Ajuda',
            href: route('requests.create'),
            icon: <HeartHandshake size={20} />,
            active: route().current('requests.create'),
            show: !isVolunteer
        },
        // 2. O Voluntário acessa o Mural (Mostramos apenas se FOR voluntário)
        {
            name: 'Mural de Oportunidades',
            href: route('wall.index'),
            icon: <Search size={20} />,
            active: route().current('wall.index'),
            show: isVolunteer
        },
        // 3. Ambos possuem histórico, mas podemos mudar o nome dinamicamente
        {
            name: isVolunteer ? 'Meus Atendimentos' : 'Meus Pedidos',
            href: route('appointments.index'),
            icon: <CalendarCheck size={20} />,
            active: route().current('appointments.index'),
            show: true
        },
    ];

    return (
        <aside className="hidden sm:flex w-64 flex-col bg-white border-r border-gray-100 shadow-sm min-h-screen sticky top-0">
            <nav className="flex-1 mt-6 px-4 space-y-1">
                {menuItems.filter(item => item.show).map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${item.active
                                ? 'bg-blue-50 text-blue-700 shadow-sm font-semibold'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                    >
                        <span className={item.active ? 'text-blue-600' : 'text-gray-400'}>
                            {item.icon}
                        </span>
                        {item.name}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}