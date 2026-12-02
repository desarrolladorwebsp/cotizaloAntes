type ResponsivePosterProps = {
  mobile: string;
  desktop: string;
  priority?: boolean;
};

export function ResponsivePoster({ mobile, desktop, priority = false }: ResponsivePosterProps) {
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <img
        src={mobile}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    </picture>
  );
}
