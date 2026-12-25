import site from "@/data/site.json";

export default function SiteFooter() {
  return (
    <footer className="mt-16">
      <div className="container-page py-8 text-sm text-ink-faint">
        <p>{site.footer.copyright}</p>
        <p className="mt-1">{site.partner.status}</p>
        <p className="mt-1">{site.footer.note}</p>
        <p className="mt-1">Last updated: {site.lastUpdated}</p>
      </div>
    </footer>
  );
}
