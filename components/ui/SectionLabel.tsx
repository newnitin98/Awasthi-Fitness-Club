interface Props {
  children: React.ReactNode;
  light?: boolean;
}

export default function SectionLabel({ children, light = false }: Props) {
  return (
    <span
      className={`inline-block text-xs font-bold tracking-[0.2em] uppercase mb-3 ${
        light ? "text-[#E31E24]" : "text-[#E31E24]"
      }`}
    >
      {children}
    </span>
  );
}
