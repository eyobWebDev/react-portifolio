
interface SectionHeadingProps {
  number: string;
  title: string;
}

export default function SectionHeading({
  number,
  title
}: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="section-label">{number}.</span>
      <h2 className="section-title">{title}</h2>
      <div className="h-px flex-1 bg-slate-700/40 ml-2" />
    </div>
  );
}
