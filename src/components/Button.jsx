export const Button = ({ className = "", size = "default", children, href, onClick, type = "button" }) => {
    const baseClasses = "relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-primary focus-visible:ring-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25";

    const sizeClasses = {
        sm: "px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;

    if (href) {
        return (
            <a href={href} className={classes} style={{ display: "inline-block" }}>
                <span className="relative flex items-center justify-center gap-2">
                    {children}
                </span>
            </a>
        );
    }

    return (
        <button type={type} onClick={onClick} className={classes}>
            <span className="relative flex items-center justify-center gap-2">
                {children}
            </span>
        </button>
    );
};

export default Button;