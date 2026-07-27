const Header = ({ title, subtitle, actions }) => (
  <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between animate-fade-up">
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-caramel font-semibold mb-2">
        Coffee Brew Log
      </p>
      <h1
        className="font-display text-3xl sm:text-4xl font-semibold text-espresso"
        data-testid="page-header-title"
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 max-w-xl text-espresso/70">{subtitle}</p>
      )}
    </div>
    {actions && <div className="flex gap-2">{actions}</div>}
  </section>
);

export default Header;
