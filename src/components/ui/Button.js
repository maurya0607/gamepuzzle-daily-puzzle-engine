export default function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary: "bg-[var(--bs-primary)] text-white hover:bg-[var(--bs-accent)]",
    secondary: "bg-[var(--bs-secondary)] text-black hover:bg-[var(--bs-accent)]",
    danger: "bg-[var(--bs-error)] text-white hover:bg-[var(--bs-secondary)]",
  };

  return (
    <button
      onClick={onClick}
      className={`${styles[variant]} px-4 py-2 rounded-md font-semibold transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

