type AvatarProps = {
  src: string;
  alt?: string;
  className: string;
};

export function Avatar({ src, alt, className }: AvatarProps) {
  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt}
      className={className}
      style={{ backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center" }}
    />
  );
}
