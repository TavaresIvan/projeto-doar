import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import Sidebar from '@/Components/Sidebar'; // Importamos o novo Sidebar
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* 1. Menu Lateral (Drawer) */}
            <Sidebar user={user} />

            {/* 2. Conteúdo Principal */}
            <div className="flex-1 flex flex-col">

                {/* 3. Barra Superior Original (Mantida intacta) */}
                <nav className="border-b border-gray-100 bg-white sticky top-0 z-10">
                    <div className="mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 justify-between">
                            <div className="flex">
                                <div className="flex shrink-0 items-center">
                                    <Link href="/">
                                        <ApplicationLogo className="block h-9 w-auto fill-current text-blue-600" />
                                    </Link>
                                </div>
                                {/* Removemos os NavLinks do topo para não duplicar com o Sidebar */}
                            </div>

                            <div className="hidden sm:ms-6 sm:flex sm:items-center">
                                <div className="relative ms-3">
                                    <Dropdown>
                                        <Dropdown.Trigger>
                                            <span className="inline-flex rounded-md">
                                                <button type="button" className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium leading-4 text-gray-500 transition duration-150 ease-in-out hover:text-gray-700 focus:outline-none">
                                                    {user.name}
                                                    <svg className="-me-0.5 ms-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                                    </svg>
                                                </button>
                                            </span>
                                        </Dropdown.Trigger>
                                        <Dropdown.Content>
                                            <Dropdown.Link href={route('profile.edit')}>Perfil</Dropdown.Link>
                                            <Dropdown.Link href={route('logout')} method="post" as="button">Sair</Dropdown.Link>
                                        </Dropdown.Content>
                                    </Dropdown>
                                </div>
                            </div>

                            {/* Menu Mobile (Hamburguer) - Mantido para telas pequenas */}
                            <div className="-me-2 flex items-center sm:hidden">
                                <button onClick={() => setShowingNavigationDropdown((previousState) => !previousState)} className="...">
                                    {/* SVG Hamburguer aqui... */}
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* 4. Título da Seção (Header Dinâmico) */}
                {header && (
                    <header className="bg-white border-b border-gray-200">
                        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                            <div className="text-2xl font-bold text-gray-800">
                                {header}
                            </div>
                        </div>
                    </header>
                )}

                {/* 5. Área de Conteúdo */}
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
