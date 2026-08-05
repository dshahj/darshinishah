interface CaseStudyTileProps {
  name: string;
  year: string;
  company: string;
  claim: string;
}

export function CaseStudyTile({
  name,
  year,
  company,
  claim,
}: CaseStudyTileProps) {
  return (
    <div className="border-t border-border py-6 flex flex-col gap-1">
      <h3 className="text-h3">{name}</h3>
      <span className="text-caption text-muted">
        {year} · {company}
      </span>
      <p className="text-body text-muted mt-1">{claim}</p>
    </div>
  );
}
