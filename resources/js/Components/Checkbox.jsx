export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'h-4 w-4 rounded border-input bg-background text-primary shadow-sm transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-background ' +
                className
            }
        />
    );
}
