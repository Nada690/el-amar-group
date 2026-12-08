const { useState } = React;

window.BrandLogo = ({ light = false }) => (
  <div className="flex items-center gap-3">
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${light ? 'bg-white/10 border-gold/40' : 'bg-navy border-gold/30'} shadow-sm`}>
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
        <path d="M6 30V14L18 6L30 14V30H22V20H14V30H6Z" stroke="#C5A059" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 6V30" stroke="#C5A059" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
    </div>
    <div className="leading-tight">
      <div className={`font-serif font-bold text-lg tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
        El Amar Group
      </div>
      <div className={`text-[11px] font-medium ${light ? 'text-gold-light' : 'text-gold-dark'}`}>
        مجموعة العمار
      </div>
    </div>
  </div>
);

window.TopUtilityBar = ({ lang, toggleLang, t }) => (
  <div className="bg-navy text-white/90 text-xs py-2 border-b border-white/10 no-print">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap items-center gap-4 sm:gap-6">
        <a href="tel:19783" className="flex items-center gap-1.5 hover:text-gold transition font-semibold">
          <span className="text-gold">☎</span>
          <span>{t.hotline}</span>
        </a>
        <a href="mailto:info@elamargroup.com" className="hidden sm:flex items-center gap-1.5 hover:text-gold transition">
          <span className="text-gold">✉</span>
          <span>{t.email}</span>
        </a>
        <span className="hidden lg:inline-block text-white/70 truncate max-w-md">
          {t.addresses}
        </span>
      </div>
      <button
        onClick={toggleLang}
        className="px-3 py-1 rounded bg-white/10 hover:bg-gold hover:text-navy font-semibold transition text-xs cursor-pointer"
      >
        {t.langToggle}
      </button>
    </div>
  </div>
);

window.MainHeader = ({ route, navigate, t }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { path: "/", label: t.nav.home },
    { path: "/about", label: t.nav.about },
    { path: "/projects", label: t.nav.projects },
    { path: "/faq", label: t.nav.faq },
    { path: "/contact", label: t.nav.contact },
  ];

  const handleNav = (path) => {
    setDrawerOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between">
        <button onClick={() => handleNav("/")} className="text-start cursor-pointer">
          <window.BrandLogo />
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = route === item.path || (item.path === "/projects" && route.startsWith("/projects/"));
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`text-sm font-semibold transition cursor-pointer ${
                  active ? "text-navy border-b-2 border-gold pb-1" : "text-slate-600 hover:text-navy"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNav("/portal")}
            className="hidden sm:inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy font-bold text-sm px-5 py-2.5 rounded-lg shadow-sm transition cursor-pointer"
          >
            <span>{t.nav.portal}</span>
          </button>

          <button
            onClick={() => setDrawerOpen(!drawerOpen)}
            className="md:hidden p-2 rounded-lg border border-slate-200 text-navy hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {drawerOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={`block w-full text-start px-4 py-2.5 rounded-lg text-sm font-semibold ${
                route === item.path ? "bg-navy text-white" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("/portal")}
            className="block w-full text-center bg-gold text-navy font-bold text-sm px-4 py-3 rounded-lg mt-3"
          >
            {t.nav.portal}
          </button>
        </div>
      )}
    </header>
  );
};

window.Footer = ({ navigate, t }) => (
  <footer className="bg-navy text-white pt-14 pb-8 border-t border-gold/20 no-print">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
      <div>
        <window.BrandLogo light />
        <p className="mt-4 text-sm text-white/75 leading-relaxed">
          {t.about.subtitle}
        </p>
      </div>
      <div>
        <h4 className="text-gold font-bold text-sm uppercase tracking-wider mb-4">{t.footer.quickLinks}</h4>
        <ul className="space-y-2.5 text-sm text-white/80">
          <li><button onClick={() => navigate("/")} className="hover:text-gold transition cursor-pointer">{t.nav.home}</button></li>
          <li><button onClick={() => navigate("/about")} className="hover:text-gold transition cursor-pointer">{t.nav.about}</button></li>
          <li><button onClick={() => navigate("/projects")} className="hover:text-gold transition cursor-pointer">{t.nav.projects}</button></li>
          <li><button onClick={() => navigate("/faq")} className="hover:text-gold transition cursor-pointer">{t.nav.faq}</button></li>
          <li><button onClick={() => navigate("/portal")} className="hover:text-gold transition font-semibold text-gold cursor-pointer">{t.nav.portal}</button></li>
        </ul>
      </div>
      <div>
        <h4 className="text-gold font-bold text-sm uppercase tracking-wider mb-4">{t.footer.contactInfo}</h4>
        <ul className="space-y-2.5 text-sm text-white/80">
          <li><span className="text-gold font-semibold">☎ {t.hotline}</span></li>
          <li>✉ {t.email}</li>
          <li className="text-xs text-white/70 leading-relaxed">{t.addresses}</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/60">
      {t.footer.rights}
    </div>
  </footer>
);
