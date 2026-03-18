type IconProps = {
  path: string;
  className?: string;
};

export function Icon({ path, className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className ?? "h-5 w-5 fill-current"}
    >
      <path d={path} />
    </svg>
  );
}
