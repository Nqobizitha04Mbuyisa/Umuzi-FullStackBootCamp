import { Coffee, Github } from 'lucide-react';

const Footer = () => (
  <footer
    className="mt-20 border-t border-latte/60 bg-cream/70"
    data-testid="app-footer"
  >
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-espresso/70 sm:flex-row">
      <div className="flex items-center gap-2">
        <Coffee size={14} className="text-caramel" />
        <span>
          Built with care for pour-over people. © {new Date().getFullYear()}{' '}
          BrewLog.
        </span>
      </div>
      <a
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 hover:text-espresso transition-colors"
      >
        <Github size={14} />
        <span>Source</span>
      </a>
    </div>
  </footer>
);

export default Footer;
