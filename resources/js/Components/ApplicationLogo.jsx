export default function ApplicationLogo({
    variant = 'full',
    className = 'h-10 w-auto',
    ...props
}) {
    const src =
        variant === 'compact'
            ? '/images/logo-simbolo.png'
            : '/images/logo-projeto-doar.png';

    return (
        <img
            src={src}
            alt="Projeto Doar"
            className={`object-contain select-none ${className}`}
            {...props}
        />
    );
}
