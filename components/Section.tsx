type Props = {
  id: string;
  title: string;
  lead?: string;
  tone?: "plain" | "mist";
  children: React.ReactNode;
};

export default function Section({ id, title, lead, tone = "plain", children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tone === "mist" ? "bg-mist" : ""}>
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 md:py-28">
        <header className="mb-12 max-w-2xl">
          <h2 id={`${id}-title`} className="font-display text-[32px] font-medium leading-[1.05] tracking-tight sm:text-[44px]">
            {title}
          </h2>
          {lead && <p className="mt-4 text-[17px] text-muted">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
