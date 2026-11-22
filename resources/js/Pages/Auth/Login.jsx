import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            preserveState: true,
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout maxWidth="md">
            <Head title="Entrar" />

            <div className="mb-6">
                <h1 className="font-heading text-2xl font-bold text-foreground">
                    Entrar na sua conta
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Informe seus dados para acessar o Projeto Doar
                </p>
            </div>

            {status && (
                <div className="mb-5 rounded-lg border border-status-success-text/20 bg-status-success-bg px-3.5 py-2.5 text-sm font-medium text-status-success-text">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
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
                            autoFocus
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </div>

                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                <div>
                    <InputLabel htmlFor="password" value="Senha" />

                    <div className="relative mt-1.5">
                        <Lock className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            placeholder="Digite sua senha"
                            className="h-10 bg-background pl-9 pr-10 focus:border-primary focus:ring-ring"
                            autoComplete="current-password"
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label={
                                showPassword ? 'Ocultar senha' : 'Mostrar senha'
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

                    <InputError message={errors.password} className="mt-1.5" />
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="select-none text-sm text-muted-foreground">
                            Lembrar de mim
                        </span>
                    </label>

                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="rounded-sm text-sm font-medium text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            Esqueceu sua senha?
                        </Link>
                    )}
                </div>

                <div className="pt-1">
                    <Button
                        type="submit"
                        variant="default"
                        className="w-full h-11 font-semibold"
                        disabled={processing}
                    >
                        Entrar
                    </Button>
                </div>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
                Ainda não tem uma conta?{' '}
                <Link
                    href={route('register')}
                    className="rounded-sm font-semibold text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    Cadastre-se gratuitamente
                </Link>
            </p>
        </GuestLayout>
    );
}
