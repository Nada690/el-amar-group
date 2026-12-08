const { useState, useEffect } = React;

window.HomePage = ({ lang, navigate, t }) => {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      title: t.home.heroTitle1,
      sub: t.home.heroSub1,
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
      slug: "shores-north-coast",
    },
    {
      title: t.home.heroTitle2,
      sub: t.home.heroSub2,
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
      slug: "marina-flowers",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const current = slides[slide];

  return (
    <div className="fade-in">
      {/* Hero Slider */}
      <section className="relative h-[540px] sm:h-[620px] bg-navy overflow-hidden">
        <img
          src={current.img}
          alt={current.title}
          className="absolute inset-0 w-full h-full object-cover opacity-55 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 h-full flex flex-col justify-center">
          <span className="inline-block w-fit px-3.5 py-1 rounded-full bg-gold/20 border border-gold text-gold-light text-xs font-bold uppercase tracking-wider mb-4">
            {t.home.heroBadge}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white max-w-2xl leading-tight">
            {current.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
            {current.sub}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => navigate(`/projects/${current.slug}`)}
              className="bg-gold hover:bg-gold-dark text-navy font-bold px-7 py-3.5 rounded-lg shadow-lg transition cursor-pointer"
            >
              {t.home.exploreProjects}
            </button>
            <button
              onClick={() => navigate("/portal")}
              className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white font-semibold px-7 py-3.5 rounded-lg transition cursor-pointer"
            >
              {t.home.clientPortal}
            </button>
          </div>

          <div className="mt-10 flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  slide === idx ? "w-10 bg-gold" : "w-3 bg-white/40"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-slate-100">
          {[
            { val: t.home.stats.years, lbl: t.home.stats.yearsLabel },
            { val: t.home.stats.projects, lbl: t.home.stats.projectsLabel },
            { val: t.home.stats.resorts, lbl: t.home.stats.resortsLabel },
            { val: t.home.stats.families, lbl: t.home.stats.familiesLabel },
          ].map((st, i) => (
            <div key={i} className="p-6 sm:p-8 text-center">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-navy">{st.val}</div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-slate-500">{st.lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Developments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy">{t.home.featuredTitle}</h2>
            <p className="mt-2 text-slate-600">{t.home.featuredSub}</p>
          </div>
          <button
            onClick={() => navigate("/projects")}
            className="text-sm font-bold text-gold-dark hover:text-navy transition cursor-pointer"
          >
            {t.home.exploreProjects} →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {window.EL_AMAR_DATA.projects.slice(0, 3).map((p) => (
            <div
              key={p.slug}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition group flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 start-3 bg-navy/90 text-gold text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {t.projects[p.category]}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-serif text-xl font-bold text-navy">{p.name[lang]}</h3>
                <p className="text-xs text-slate-500 mt-1">{p.location[lang]}</p>
                <p className="text-sm text-slate-600 mt-3 line-clamp-2 flex-1">{p.summary[lang]}</p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-400">{t.projects.startingFrom}</div>
                    <div className="text-sm font-bold text-navy">{p.price[lang]}</div>
                  </div>
                  <button
                    onClick={() => navigate(`/projects/${p.slug}`)}
                    className="bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold px-4 py-2.5 rounded-lg transition cursor-pointer"
                  >
                    {t.home.viewDetails}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Inquiry Strip */}
      <section className="bg-navy py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">{t.home.quickInquiryTitle}</h3>
            <p className="mt-2 text-white/80 text-sm sm:text-base">{t.home.quickInquirySub}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:19783"
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-lg border border-white/20 transition"
            >
              ☎ {t.hotline}
            </a>
            <button
              onClick={() => navigate("/contact")}
              className="bg-gold hover:bg-gold-dark text-navy font-bold px-6 py-3.5 rounded-lg shadow transition cursor-pointer"
            >
              {t.home.requestCallback}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

window.AboutPage = ({ lang, t }) => {
  const milestones = [
    { year: "1991", title: { en: "Foundation in Cairo", ar: "التأسيس في القاهرة" }, desc: { en: "Established El Amar Group with flagship residential towers in Heliopolis.", ar: "تأسيس مجموعة العمار بأولى الأبراج السكنية في مصر الجديدة." } },
    { year: "2006", title: { en: "Marina Flowers – North Coast", ar: "مارينا فلاورز – الساحل الشمالي" }, desc: { en: "Launched our signature coastal resort spanning lush botanical gardens.", ar: "إطلاق منتجعنا الساحلي المتميز وسط الحدائق النباتية." } },
    { year: "2020", title: { en: "Shores – North Coast", ar: "شورز – الساحل الشمالي" }, desc: { en: "Introduced Mediterranean lagoon living at Km 76.", ar: "تقديم تجربة البحيرات المتوسطية في الكيلو 76." } },
    { year: "2026", title: { en: "Integrated Client Portal", ar: "بوابة العملاء المتكاملة" }, desc: { en: "Digital transformation enabling live finishing customization & tracking.", ar: "التحول الرقمي لتمكين تخصيص التشطيبات ومتابعة التنفيذ." } },
  ];

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">{t.about.title}</h1>
        <p className="mt-3 text-slate-600">{t.about.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="font-serif text-2xl font-bold text-navy">{t.about.historyTitle}</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">{t.about.historyText}</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-offwhite border border-slate-200">
              <h3 className="font-bold text-navy text-sm">{t.about.missionTitle}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{t.about.missionText}</p>
            </div>
            <div className="p-4 rounded-xl bg-offwhite border border-slate-200">
              <h3 className="font-bold text-navy text-sm">{t.about.visionTitle}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{t.about.visionText}</p>
            </div>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
          alt="El Amar Architecture"
          className="rounded-xl w-full h-80 object-cover shadow"
        />
      </div>

      {/* Leadership Message */}
      <div className="bg-navy text-white p-8 sm:p-12 rounded-2xl text-center max-w-4xl mx-auto shadow-lg">
        <span className="text-gold text-xs font-bold uppercase tracking-widest">{t.about.leadershipTitle}</span>
        <blockquote className="mt-4 font-serif text-xl sm:text-2xl italic leading-relaxed">
          "{t.about.leadershipQuote}"
        </blockquote>
        <div className="mt-5 text-sm font-semibold text-gold-light">{t.about.leadershipAuthor}</div>
      </div>

      {/* Milestones */}
      <div>
        <h2 className="font-serif text-2xl font-bold text-navy mb-6">{t.about.milestonesTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {milestones.map((m, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="text-gold font-serif text-2xl font-bold">{m.year}</div>
              <h3 className="mt-2 font-bold text-navy">{m.title[lang]}</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{m.desc[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

window.ProjectsPage = ({ lang, navigate, t }) => {
  const [filter, setFilter] = useState("all");
  const list = window.EL_AMAR_DATA.projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">{t.projects.title}</h1>
        <p className="mt-2 text-slate-600">{t.projects.subtitle}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {["all", "coastal", "residential", "commercial"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
              filter === cat
                ? "bg-navy text-gold shadow"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            {t.projects[cat]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {list.map((p) => (
          <div key={p.slug} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition flex flex-col">
            <div className="relative h-64">
              <img src={p.image} alt={p.name[lang]} className="w-full h-full object-cover" />
              <span className="absolute top-4 start-4 bg-navy text-gold text-xs font-bold px-3 py-1 rounded-full uppercase">
                {t.projects[p.category]}
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h2 className="font-serif text-2xl font-bold text-navy">{p.name[lang]}</h2>
              <p className="text-xs text-slate-500 mt-1">{p.location[lang]}</p>
              <p className="text-sm text-slate-600 mt-3 flex-1">{p.summary[lang]}</p>
              <div className="mt-5 grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block">{t.projects.startingFrom}</span>
                  <span className="font-bold text-navy">{p.price[lang]}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">{t.projects.areaRange}</span>
                  <span className="font-bold text-navy">{p.areaRange[lang]}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">{t.projects.delivery}</span>
                  <span className="font-bold text-navy">{p.delivery[lang]}</span>
                </div>
              </div>
              <button
                onClick={() => navigate(`/projects/${p.slug}`)}
                className="mt-5 w-full bg-navy hover:bg-gold hover:text-navy text-white font-bold py-3 rounded-lg transition cursor-pointer"
              >
                {t.projects.viewProject}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

window.ProjectDetailPage = ({ slug, lang, navigate, t }) => {
  const project = window.EL_AMAR_DATA.projects.find((p) => p.slug === slug) || window.EL_AMAR_DATA.projects[0];
  const [sent, setSent] = useState(false);

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <button
        onClick={() => navigate("/projects")}
        className="text-sm font-semibold text-navy hover:text-gold transition cursor-pointer"
      >
        ← {t.projects.backToProjects}
      </button>

      <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-lg">
        <img src={project.image} alt={project.name[lang]} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent flex flex-col justify-end p-8">
          <span className="text-gold text-xs font-bold uppercase">{t.projects[project.category]}</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mt-1">{project.name[lang]}</h1>
          <p className="text-white/80 text-sm mt-1">{project.location[lang]}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h2 className="font-serif text-xl font-bold text-navy mb-3">{t.projects.highlights}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.highlights[lang].map((h, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="text-gold font-bold">✓</span> {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h2 className="font-serif text-xl font-bold text-navy mb-4">{t.projects.unitTypes}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead className="bg-offwhite text-slate-500 text-xs uppercase">
                  <tr>
                    <th className="p-3 text-start">{t.portal.myUnit.labels.unitType}</th>
                    <th className="p-3 text-start">{t.portal.unitSummary.area}</th>
                    <th className="p-3 text-start">{t.projects.startingFrom}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {project.unitTypes.map((u, i) => (
                    <tr key={i}>
                      <td className="p-3 font-semibold text-navy">{u.type[lang]}</td>
                      <td className="p-3">{u.area}</td>
                      <td className="p-3 font-bold text-gold-dark">{u.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h2 className="font-serif text-xl font-bold text-navy mb-4">{t.projects.amenities}</h2>
            <div className="flex flex-wrap gap-2.5">
              {project.amenities[lang].map((a, i) => (
                <span key={i} className="px-3.5 py-2 rounded-lg bg-offwhite border border-slate-200 text-xs font-semibold text-navy">
                  {a}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold text-navy mb-4">{t.projects.gallery}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.gallery.map((g, i) => (
                <img key={i} src={g} alt="Gallery" className="h-44 w-full object-cover rounded-xl border border-slate-200" />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit sticky top-24">
          <h3 className="font-serif text-xl font-bold text-navy mb-4">{t.projects.inquireTitle}</h3>
          {sent ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
              {t.projects.inquireSuccess}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <input required placeholder={t.contact.name} className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
              <input required placeholder={t.contact.phone} className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
              <textarea rows="3" placeholder={t.contact.message} className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
              <button type="submit" className="w-full bg-gold hover:bg-gold-dark text-navy font-bold py-3 rounded-lg transition cursor-pointer">
                {t.contact.send}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

window.FaqPage = ({ lang, t }) => {
  const [cat, setCat] = useState("booking");
  const [openIdx, setOpenIdx] = useState(0);

  const filtered = window.EL_AMAR_DATA.faqs.filter((f) => f.category === cat);

  return (
    <div className="fade-in max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="text-center mb-10">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">{t.faq.title}</h1>
        <p className="mt-2 text-slate-600">{t.faq.subtitle}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {Object.keys(t.faq.categories).map((key) => (
          <button
            key={key}
            onClick={() => { setCat(key); setOpenIdx(0); }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
              cat === key ? "bg-navy text-gold" : "bg-white border border-slate-200 text-slate-600"
            }`}
          >
            {t.faq.categories[key]}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <button
              onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
              className="w-full p-5 text-start flex items-center justify-between font-bold text-navy cursor-pointer"
            >
              <span>{item.q[lang]}</span>
              <span className="text-gold text-xl">{openIdx === idx ? "−" : "+"}</span>
            </button>
            {openIdx === idx && (
              <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                {item.a[lang]}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

window.ContactPage = ({ lang, t }) => {
  const [sent, setSent] = useState(false);

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">{t.contact.title}</h1>
        <p className="mt-2 text-slate-600">{t.contact.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-navy mb-6">{t.contact.formTitle}</h2>
          {sent ? (
            <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium">
              {t.contact.sentSuccess}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.name}</label>
                <input required className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.phone}</label>
                <input required className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.project}</label>
                <select className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm bg-white">
                  {window.EL_AMAR_DATA.projects.map((p) => (
                    <option key={p.slug}>{p.name[lang]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.message}</label>
                <textarea rows="4" required className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm" />
              </div>
              <button type="submit" className="w-full bg-gold hover:bg-gold-dark text-navy font-bold py-3.5 rounded-lg transition cursor-pointer">
                {t.contact.send}
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-navy text-white p-6 rounded-2xl flex items-center justify-between">
            <div>
              <div className="text-xs text-gold font-bold uppercase">{t.contact.hotlineTitle}</div>
              <div className="font-serif text-3xl font-bold mt-1">{t.hotline}</div>
            </div>
            <a href="tel:19783" className="bg-gold text-navy font-bold px-5 py-2.5 rounded-lg text-sm">
              Call Now
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-navy text-sm">{t.contact.heliopolis}</h3>
              <p className="text-xs text-slate-600 mt-2">{t.contact.heliopolisAddr}</p>
              <p className="text-[11px] text-gold-dark font-semibold mt-2">{t.contact.hours}</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-navy text-sm">{t.contact.qasr}</h3>
              <p className="text-xs text-slate-600 mt-2">{t.contact.qasrAddr}</p>
              <p className="text-[11px] text-gold-dark font-semibold mt-2">{t.contact.hours}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-navy text-sm mb-3">{t.contact.mapTitle}</h3>
            <div className="h-48 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 text-xs border border-slate-200">
              📍 120 Al-Thawra St., Heliopolis, Cairo (30.0886° N, 31.3411° E)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
