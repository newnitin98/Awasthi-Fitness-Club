interface Props {
  children: React.ReactNode;
  sub?: string;
  light?: boolean;
  center?: boolean;
  accentLine?: boolean;
}

export default function SectionHeading({
  children,
  sub,
  light = false,
  center = false,
  accentLine = false,
}: Props) {
  return (
    <div className={center ? "text-center" : ""}>
      <h2
        className={`text-4xl md:text-5xl font-display leading-tight ${
          light ? "text-white" : "text-[#0D0D0D]"
        } ${accentLine ? "accent-line" : ""}`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {children}
      </h2>
      {sub && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed max-w-2xl ${
            center ? "mx-auto" : ""
          } ${light ? "text-gray-300" : "text-gray-600"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
