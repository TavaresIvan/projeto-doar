import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import GuestLayout from '@/Layouts/GuestLayout';
import { cn } from '@/lib/utils';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    Eye,
    EyeOff,
    HandHeart,
    HeartHandshake,
    IdCard,
    Lock,
    Mail,
    User,
} from 'lucide-react';
import { useState } from 'react';

const profileOptions = [
    {
        value: 'recipient',
        title: 'Receber Ajuda',
        description: 'Beneficiado',
        icon: HandHeart,
    },
    {
        value: 'volunteer',
        title: 'Quero Ajudar',
        description: 'Voluntário',
        icon: HeartHandshake,
    },
];

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] =
        useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        cpf: '',
        profile_type: 'recipient',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            preserveState: true,
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout maxWidth="lg">
            <Head title="Cadastro" />

            <div className="mb-5">
                <h1 className="font-heading text-2xl font-bold text-foreground">
                    Criar sua conta
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Escolha como você deseja participar da comunidade
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                {/* Seletor Visual de Perfil */}
                <div>
                    <input
                        type="hidden"
                        name="profile_type"
                        value={data.profile_type}
                    />
                    <div
                        role="radiogroup"
                        aria-label="Como deseja participar"
                        className="grid grid-cols-2 gap-3"
                    >
                        {profileOptions.map((option) => {
                            const Icon = option.icon;
                            const isSelected =
                                data.profile_type === option.value;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    role="radio"
                                    aria-checked={isSelected}
                                    onClick={() =>
                                        setData('profile_type', option.value)
                                    }
                                    className={cn(
                                        'group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                                        isSelected
                                            ? 'border-primary bg-secondary/70 ring-1 ring-primary text-primary'
                                            : 'border-border bg-background/60 text-foreground hover:bg-muted/60'
                                    )}
                                >
                                    <div
                                        className={cn(
                                            'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors',
                                            isSelected
                                                ? 'bg-primary text-primary-foreground shadow-sm'
                                                : 'bg-muted text-muted-foreground group-hover:text-foreground'
                                        )}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <p
                                            className={cn(
                                                'text-sm font-semibold leading-tight',
                                                isSelected
                                                    ? 'text-primary'
                                                    : 'text-foreground'
                                            )}
                                        >
                                            {option.title}
                                        </p>
                                        <p
                                            className={cn(
                                                'mt-0.5 text-xs leading-tight',
                                                isSelected
                                                    ? 'text-primary/80'
                                                    : 'text-muted-foreground'
                                            )}
                                        >
                                            {option.description}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <InputError
                        message={errors.profile_type}
                        className="mt-1.5"
                    />
                </div>

                {/* Campos compactos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Nome Completo (Largura total) */}
                    <div className="sm:col-span-2">
                        <InputLabel htmlFor="name" value="Nome Completo" />

                        <div className="relative mt-1.5">
                            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="name"
                                name="name"
                                value={data.name}
                                placeholder="Seu nome completo"
                                className="h-10 bg-background pl-9 focus:border-primary focus:ring-ring"
                                autoComplete="name"
                                autoFocus
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                required
                            />
                        </div>

                        <InputError message={errors.name} className="mt-1.5" />
                    </div>

                    {/* E-mail */}
                    <div>
                        <InputLabel htmlFor="email" value="E-mail" />

                        <div className="relative mt-1.5">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                placeholder="seu@email.com"
                                className="h-10 bg-background pl-9 focus:border-primary focus:ring-ring"
                                autoComplete="username"
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                required
                            />
                        </div>

                        <InputError message={errors.email} className="mt-1.5" />
                    </div>

                    {/* CPF */}
                    <div>
                        <InputLabel htmlFor="cpf" value="CPF" />

                        <div className="relative mt-1.5">
                            <IdCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="cpf"
                                name="cpf"
                                value={data.cpf}
                                placeholder="000.000.000-00"
                                className="h-10 bg-background pl-9 focus:border-primary focus:ring-ring"
                                onChange={(e) => setData('cpf', e.target.value)}
                                required
                            />
                        </div>

                        <InputError message={errors.cpf} className="mt-1.5" />
                    </div>

                    {/* Senha */}
                    <div>
                        <InputLabel htmlFor="password" value="Senha" />

                        <div className="relative mt-1.5">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={data.password}
                                placeholder="Mínimo 6 caracteres"
                                className="h-10 bg-background pl-9 pr-10 focus:border-primary focus:ring-ring"
                                autoComplete="new-password"
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                required
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword((prev) => !prev)
                                }
                                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                aria-label={
                                    showPassword
                                        ? 'Ocultar senha'
                                        : 'Mostrar senha'
                                }
                                aria-pressed={showPassword}
                            >
                                {showPassword ? (
                                    <EyeOff className="pointer-events-none h-4 w-4" />
                                ) : (
                                    <Eye className="pointer-events-none h-4 w-4" />
                                )}
                            </button>
                        </div>

                        <InputError
                            message={errors.password}
                            className="mt-1.5"
                        />
                    </div>

                    {/* Confirmar Senha */}
                    <div>
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Confirmar Senha"
                        />

                        <div className="relative mt-1.5">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="password_confirmation"
                                type={
                                    showPasswordConfirmation
                                        ? 'text'
                                        : 'password'
                                }
                                name="password_confirmation"
                                value={data.password_confirmation}
                                placeholder="Repita a senha"
                                className="h-10 bg-background pl-9 pr-10 focus:border-primary focus:ring-ring"
                                autoComplete="new-password"
                                onChange={(e) =>
                                    setData(
                                        'password_confirmation',
                                        e.target.value
                                    )
                                }
                                required
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setShowPasswordConfirmation(
                                        (prev) => !prev
                                    )
                                }
                                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                aria-label={
                                    showPasswordConfirmation
                                        ? 'Ocultar confirmação de senha'
                                        : 'Mostrar confirmação de senha'
                                }
                                aria-pressed={showPasswordConfirmation}
                            >
                                {showPasswordConfirmation ? (
                                    <EyeOff className="pointer-events-none h-4 w-4" />
                                ) : (
                                    <Eye className="pointer-events-none h-4 w-4" />
                                )}
                            </button>
                        </div>

                        <InputError
                            message={errors.password_confirmation}
                            className="mt-1.5"
                        />
                    </div>
                </div>

                <div className="pt-1">
                    <Button
                        type="submit"
                        variant="default"
                        className="w-full h-11 font-semibold"
                        disabled={processing}
                    >
                        Criar Conta
                    </Button>
                </div>
            </form>

            <p className="mt-5 text-center text-sm text-muted-foreground">
                Já possui cadastro?{' '}
                <Link
                    href={route('login')}
                    className="rounded-sm font-semibold text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    Fazer login
                </Link>
            </p>
        </GuestLayout>
    );
}
