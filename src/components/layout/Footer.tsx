export function Footer() {
  return (
    <footer className="flex flex-col md:flex-row md:items-center px-4 py-8 md:px-[40px] border-t border-border">
      <div className="text-caption text-muted text-left">
        <span>Darshini Shah</span>
        <span className="mx-2 opacity-30">·</span>
        <span>Designed and built by hand</span>
      </div>
      <div className="mt-2 md:mt-0 md:ml-[260px] flex gap-6 text-caption text-muted">
        <a
          href="mailto:hello@darshinishah.com"
          className="link"
        >
          hello@darshinishah.com
        </a>
        <a
          href="https://www.linkedin.com/in/sdarshini/"
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
