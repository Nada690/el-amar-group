const { useState } = React;

window.PortalLoginPage = ({ lang, toggleLang, navigate, onLogin, t }) => {
  const [unitCode, setUnitCode] = useState("SH-A204");
  const [password, setPassword] = useState("elamar2026");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = unitCode.trim().toUpperCase();
    const validPass = password.trim() === "elamar2026" || password.trim() === "482910";
    if (window.EL_AMAR_DATA.portalUnits[code] && validPass) {
      setError("");
      onLogin(code);
    } else {
      setError(t.portal.invalidCreds);
    }
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col justify-center items-center p-4 fade-in">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-gold/30">
        <div className="bg-navy-dark p-6 text-white flex items-center justify-between border-b border-gold/20">
          <window.BrandLogo light />
          <button
            onClick={toggleLang}
            className="px-3 py-1 rounded bg-white/10 hover:bg-gold hover:text-navy text-xs font-bold transition cursor-pointer"
          >
            {t.langToggle}
          </button>
        </div>

        <div className="p-8">
          <h1 className="font-serif text-2xl font-bold text-navy">{t.portal.loginTitle}</h1>
          <p className="text-xs text-slate-500 mt-1">{t.portal.loginSub}</p>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.portal.unitCode}</label>
              <input
                value={unitCode}
                onChange={(e) => setUnitCode(e.target.value)}
                placeholder={t.portal.unitCodePlaceholder}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-navy"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">{t.portal.passwordOtp}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.portal.passwordPlaceholder}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-navy"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gold hover:bg-gold-dark text-navy font-bold py-3 rounded-lg shadow transition cursor-pointer"
            >
              {t.portal.signIn}
            </button>
          </form>

          <div className="mt-5 p-3 rounded-lg bg-offwhite border border-slate-200 text-[11px] text-slate-600 text-center">
            {t.portal.demoHint}
          </div>

          <button
            onClick={() => navigate("/")}
            className="mt-5 w-full text-center text-xs font-semibold text-navy hover:text-gold transition cursor-pointer"
          >
            ← {t.portal.backToHome}
          </button>
        </div>
      </div>
    </div>
  );
};

window.PortalDashboard = ({ unitCode, section, lang, toggleLang, navigate, onLogout, onSwitchUnit, t }) => {
  const unit = window.EL_AMAR_DATA.portalUnits[unitCode] || window.EL_AMAR_DATA.portalUnits["SH-A204"];
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Finishing state
  const [finishTab, setFinishTab] = useState("general");
  const [selectedRoom, setSelectedRoom] = useState("Living Room");
  const [previewRoom, setPreviewRoom] = useState("Living Room");
  const [savedToast, setSavedToast] = useState(false);
  const [selections, setSelections] = useState({
    mainFlooring: "titanic-60",
    wallPaint: "jotun-ivory",
    doorDesign: "oak-classic",
    bathroomTiles: "celyne-bath",
    bathroomType: "shower-cabin",
    bathroomSink: "ideal-standard",
    toilet: "floor-mounted",
    sinkMixer: "grohe-chrome",
    showerMixer: "hansgrohe-std",
    kitchenType: "open-american",
    kitchenTiles: "dina-kitchen",
    kitchenCountertop: "granite-black",
    kitchenSink: "franke-steel",
    kitchenMixer: "grohe-spout",
  });

  // Documents search
  const [docSearch, setDocSearch] = useState("");

  // Maintenance tickets
  const [tickets, setTickets] = useState([
    { id: "TK-104", category: "Plumbing", subject: "Balcony drain check", status: "Resolved", date: "2026-10-12" },
    { id: "TK-118", category: "Electrical", subject: "Dimmer switch calibration", status: "In Progress", date: "2026-11-28" },
  ]);
  const [newTicket, setNewTicket] = useState({ category: "Plumbing", subject: "", description: "" });

  // Messages
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    { sender: "support", text: lang === "ar" ? "مرحباً بكم في خدمة عملاء مجموعة العمار. كيف يمكننا مساعدتكم؟" : "Welcome to El Amar Customer Service. How can we assist you today?", time: "10:00 AM" },
  ]);

  const computeUpgradeCost = () => {
    let total = 0;
    Object.values(window.EL_AMAR_DATA.finishingCatalog).forEach((group) => {
      group.forEach((item) => {
        const opt = item.options.find((o) => o.id === selections[item.key]);
        if (opt) total += opt.price;
      });
    });
    return total;
  };

  const upgradeCost = computeUpgradeCost();
  const totalContract = unit.basePrice + upgradeCost;

  const navSections = [
    { id: "my-unit", label: t.portal.sections.myUnit, icon: "🏠" },
    { id: "finishing", label: t.portal.sections.finishing, icon: "🎨" },
    { id: "preview", label: t.portal.sections.preview, icon: "👁" },
    { id: "payments", label: t.portal.sections.payments, icon: "💳" },
    { id: "construction", label: t.portal.sections.construction, icon: "🏗" },
    { id: "documents", label: t.portal.sections.documents, icon: "📄" },
    { id: "maintenance", label: t.portal.sections.maintenance, icon: "🔧" },
    { id: "messages", label: t.portal.sections.messages, icon: "💬" },
  ];

  const activeSection = section || "my-unit";
  const roomsList = ["Living Room", "Master Bedroom", "Bedroom 2", "Bedroom 3"];
  const previewRoomsList = ["Living Room", "Master Bedroom", "Bedroom 2", "Bedroom 3", "Kitchen", "Main Bathroom", "Bathroom 2", "Bathroom 3"];

  const getSelectedOption = (key) => {
    for (const grp of Object.values(window.EL_AMAR_DATA.finishingCatalog)) {
      const found = grp.find((i) => i.key === key);
      if (found) return found.options.find((o) => o.id === selections[key]) || found.options[0];
    }
    return { name: "", color: "#E2E8F0" };
  };

  return (
    <div className="min-h-screen bg-offwhite flex flex-col">
      {/* Portal Top Bar */}
      <header className="bg-navy text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-gold/30 sticky top-0 z-40 no-print">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDrawerOpen(!drawerOpen)}
            className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            ☰
          </button>
          <button onClick={() => navigate("/")} className="text-start cursor-pointer">
            <window.BrandLogo light />
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => onSwitchUnit(unit.code === "SH-A204" ? "MF-B108" : "SH-A204")}
            className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
          >
            {t.portal.switchUnit} ({unit.code === "SH-A204" ? "MF-B108" : "SH-A204"})
          </button>
          <button
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-gold hover:text-navy text-xs font-bold transition cursor-pointer"
          >
            {t.langToggle}
          </button>
          <button
            onClick={onLogout}
            className="px-3 py-1.5 rounded-lg bg-gold text-navy text-xs font-bold hover:bg-gold-dark transition cursor-pointer"
          >
            {t.portal.logout}
          </button>
        </div>
      </header>

      {/* Active Unit Summary Strip */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-lg bg-navy text-gold font-bold text-sm">{unit.code}</span>
            <div>
              <div className="font-bold text-navy text-sm">{unit.project[lang]} — {unit.unitType[lang]}</div>
              <div className="text-xs text-slate-500">
                {unit.area} • {unit.bedrooms} {t.portal.unitSummary.bedrooms} • {unit.bathrooms} {t.portal.unitSummary.bathrooms}
              </div>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            unit.status === "delivered" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
          }`}>
            {unit.status === "delivered" ? t.portal.unitSummary.delivered : t.portal.unitSummary.inProgress}
          </span>
        </div>
      </div>

      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white border-e border-slate-200 p-4 space-y-1 no-print">
          {navSections.map((s) => (
            <button
              key={s.id}
              onClick={() => navigate(`/portal/${s.id}`)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                activeSection === s.id ? "bg-navy text-gold shadow-sm" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </aside>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="w-64 bg-white h-full p-4 space-y-1 shadow-2xl">
              <div className="flex justify-between items-center pb-3 mb-2 border-b border-slate-200">
                <span className="font-bold text-navy">{unit.code}</span>
                <button onClick={() => setDrawerOpen(false)} className="text-slate-500 text-lg">✕</button>
              </div>
              {navSections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setDrawerOpen(false); navigate(`/portal/${s.id}`); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold ${
                    activeSection === s.id ? "bg-navy text-gold" : "text-slate-600"
                  }`}
                >
                  <span>{s.icon}</span>
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
            <div className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
          </div>
        )}

        {/* Main Portal Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 fade-in overflow-x-hidden">
          {activeSection === "my-unit" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Master Plan */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h2 className="font-serif text-lg font-bold text-navy mb-4">{t.portal.myUnit.masterPlanTitle}</h2>
                  <div className="relative h-64 bg-sky-50 rounded-xl border border-slate-200 p-4 overflow-hidden">
                    <div className="absolute top-3 start-3 text-[11px] font-bold text-navy bg-white/80 px-2 py-1 rounded">Zone A</div>
                    <div className="absolute top-3 end-3 text-[11px] font-bold text-navy bg-white/80 px-2 py-1 rounded">Zone B</div>
                    {/* Lagoons */}
                    <div className="absolute inset-x-12 top-16 bottom-12 bg-cyan-200/70 rounded-full border border-cyan-300 flex items-center justify-center text-xs font-semibold text-cyan-900">
                      Crystal Lagoon
                    </div>
                    {/* Buildings */}
                    <div className="absolute top-12 start-6 w-12 h-8 bg-slate-300 rounded border border-slate-400" />
                    <div className="absolute bottom-8 start-10 w-14 h-8 bg-gold rounded border-2 border-navy flex items-center justify-center text-[10px] font-bold text-navy shadow-lg animate-pulse">
                      {unit.code}
                    </div>
                    <div className="absolute top-14 end-8 w-12 h-8 bg-slate-300 rounded border border-slate-400" />
                    <div className="absolute bottom-10 end-10 w-12 h-8 bg-slate-300 rounded border border-slate-400" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gold border border-navy inline-block" /> {t.portal.myUnit.legendYourUnit}</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-slate-300 inline-block" /> {t.portal.myUnit.legendBuildings}</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-cyan-200 inline-block" /> {t.portal.myUnit.legendFacilities}</span>
                  </div>
                </div>

                {/* 2D Architectural Floor Plan */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h2 className="font-serif text-lg font-bold text-navy mb-4">{t.portal.myUnit.floorPlanTitle}</h2>
                  <div className="relative h-64 bg-slate-50 rounded-xl border-2 border-navy/20">
                    {unit.floorPlanRooms.map((r, i) => (
                      <div
                        key={i}
                        style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}
                        className="absolute border border-navy/40 bg-white/90 flex flex-col items-center justify-center p-1 text-center"
                      >
                        <span className="text-[10px] font-bold text-navy leading-tight">{r.name[lang]}</span>
                        <span className="text-[9px] text-slate-500">{r.dims}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Unit Details */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h2 className="font-serif text-lg font-bold text-navy mb-4">{t.portal.myUnit.unitDetailsTitle}</h2>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {[
                      [t.portal.myUnit.labels.unitNumber, unit.code],
                      [t.portal.myUnit.labels.unitType, unit.unitType[lang]],
                      [t.portal.myUnit.labels.project, unit.project[lang]],
                      [t.portal.myUnit.labels.zone, unit.zone[lang]],
                      [t.portal.myUnit.labels.floor, unit.floor[lang]],
                      [t.portal.myUnit.labels.area, unit.area],
                      [t.portal.myUnit.labels.bedrooms, unit.bedrooms],
                      [t.portal.myUnit.labels.bathrooms, unit.bathrooms],
                    ].map(([k, v], i) => (
                      <div key={i} className="p-3 rounded-lg bg-offwhite border border-slate-100">
                        <div className="text-[11px] text-slate-400">{k}</div>
                        <div className="font-bold text-navy mt-0.5">{v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Progress */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h2 className="font-serif text-lg font-bold text-navy mb-4">{t.portal.myUnit.projectProgressTitle}</h2>
                  <div className="space-y-4">
                    {unit.progressBars.map((bar, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-xs font-bold text-navy mb-1">
                          <span>{bar.label[lang]}</span>
                          <span>{bar.pct}%</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${bar.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === "finishing" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-2xl font-bold text-navy">{t.portal.finishing.title}</h1>
                  <p className="text-xs text-slate-500 mt-1">{t.portal.finishing.subtitle}</p>
                </div>
                <button
                  onClick={() => { setSavedToast(true); setTimeout(() => setSavedToast(false), 3000); }}
                  className="bg-gold hover:bg-gold-dark text-navy font-bold text-xs px-5 py-2.5 rounded-lg shadow cursor-pointer"
                >
                  {t.portal.finishing.saveSelections}
                </button>
              </div>

              {savedToast && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  ✓ {t.portal.finishing.savedToast}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-5">
                  {/* Category Tabs */}
                  <div className="flex gap-2 border-b border-slate-200 pb-3">
                    {["general", "bathrooms", "kitchen"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setFinishTab(tab)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                          finishTab === tab ? "bg-navy text-gold" : "bg-white text-slate-600 border border-slate-200"
                        }`}
                      >
                        {t.portal.finishing.tabs[tab]}
                      </button>
                    ))}
                  </div>

                  {/* Room Selector Pills */}
                  {finishTab === "general" && (
                    <div className="flex flex-wrap gap-2">
                      {roomsList.map((r) => (
                        <button
                          key={r}
                          onClick={() => setSelectedRoom(r)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                            selectedRoom === r ? "bg-gold text-navy" : "bg-white border border-slate-200 text-slate-600"
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Swatch Cards */}
                  <div className="space-y-5">
                    {window.EL_AMAR_DATA.finishingCatalog[finishTab].map((group) => (
                      <div key={group.key} className="bg-white p-5 rounded-xl border border-slate-200">
                        <h3 className="font-bold text-navy text-sm mb-3">{group.label[lang]}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {group.options.map((opt) => {
                            const active = selections[group.key] === opt.id;
                            return (
                              <button
                                key={opt.id}
                                onClick={() => setSelections({ ...selections, [group.key]: opt.id })}
                                className={`flex items-center gap-3 p-3 rounded-xl border text-start transition cursor-pointer ${
                                  active ? "border-navy bg-navy/5 ring-2 ring-gold" : "border-slate-200 hover:border-slate-300"
                                }`}
                              >
                                <span
                                  className="w-10 h-10 rounded-lg border border-slate-300 shrink-0"
                                  style={{ backgroundColor: opt.color }}
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="text-xs font-bold text-navy truncate">{opt.name}</div>
                                  <div className="text-[11px] text-slate-500">{opt.type}</div>
                                </div>
                                <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                                  opt.price === 0 ? "bg-emerald-100 text-emerald-800" : "bg-gold/20 text-navy"
                                }`}>
                                  {opt.price === 0 ? t.portal.finishing.included : `+${opt.price.toLocaleString()} EGP`}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Unit Preview Panel */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm h-fit sticky top-24 space-y-4">
                  <h3 className="font-serif text-lg font-bold text-navy">{t.portal.finishing.livePreview}</h3>
                  <select
                    value={previewRoom}
                    onChange={(e) => setPreviewRoom(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                  >
                    {previewRoomsList.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>

                  <div
                    className="h-44 rounded-xl border border-slate-200 p-4 flex flex-col justify-between transition-colors"
                    style={{ backgroundColor: getSelectedOption("wallPaint").color }}
                  >
                    <div className="bg-white/90 px-3 py-1 rounded text-xs font-bold text-navy w-fit">
                      {previewRoom}
                    </div>
                    <div
                      className="h-14 rounded-lg border border-black/10 flex items-center px-3 text-[11px] font-bold text-navy shadow-inner"
                      style={{
                        backgroundColor: previewRoom.includes("Bath")
                          ? getSelectedOption("bathroomTiles").color
                          : previewRoom === "Kitchen"
                          ? getSelectedOption("kitchenTiles").color
                          : getSelectedOption("mainFlooring").color,
                      }}
                    >
                      {previewRoom.includes("Bath")
                        ? getSelectedOption("bathroomTiles").name
                        : previewRoom === "Kitchen"
                        ? getSelectedOption("kitchenTiles").name
                        : getSelectedOption("mainFlooring").name}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-navy text-white">
                    <div className="text-xs text-white/70">{t.portal.finishing.totalUpgrades}</div>
                    <div className="font-serif text-2xl font-bold text-gold mt-1">
                      {upgradeCost.toLocaleString()} EGP
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === "preview" && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="font-serif text-2xl font-bold text-navy">{t.portal.sections.preview}</h1>
                <div className="flex flex-wrap gap-2">
                  {previewRoomsList.map((r) => (
                    <button
                      key={r}
                      onClick={() => setPreviewRoom(r)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        previewRoom === r ? "bg-navy text-gold" : "bg-offwhite text-slate-600"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div
                className="h-80 rounded-2xl border border-slate-200 p-8 flex flex-col justify-between"
                style={{ backgroundColor: getSelectedOption("wallPaint").color }}
              >
                <div className="bg-white/95 px-4 py-2 rounded-xl shadow w-fit">
                  <div className="text-sm font-bold text-navy">{previewRoom}</div>
                  <div className="text-xs text-slate-500">Wall: {getSelectedOption("wallPaint").name}</div>
                </div>
                <div
                  className="h-24 rounded-xl border border-black/10 p-4 flex items-center justify-between shadow-inner"
                  style={{ backgroundColor: getSelectedOption("mainFlooring").color }}
                >
                  <span className="text-sm font-bold text-navy">Flooring: {getSelectedOption("mainFlooring").name}</span>
                  <span className="text-xs font-bold bg-navy text-gold px-3 py-1 rounded-full">
                    Upgrades: {upgradeCost.toLocaleString()} EGP
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeSection === "payments" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="font-serif text-2xl font-bold text-navy">{t.portal.payments.title}</h1>
                <button
                  onClick={() => window.print()}
                  className="bg-navy text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-gold hover:text-navy transition cursor-pointer no-print"
                >
                  🖨 {t.portal.payments.printSchedule}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-500">{t.portal.payments.basePrice}</div>
                  <div className="font-serif text-xl font-bold text-navy mt-1">{unit.basePrice.toLocaleString()} EGP</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <div className="text-xs text-slate-500">{t.portal.payments.upgradesPrice}</div>
                  <div className="font-serif text-xl font-bold text-gold-dark mt-1">+{upgradeCost.toLocaleString()} EGP</div>
                </div>
                <div className="bg-navy text-white p-5 rounded-xl">
                  <div className="text-xs text-white/70">{t.portal.payments.totalContract}</div>
                  <div className="font-serif text-xl font-bold text-gold mt-1">{totalContract.toLocaleString()} EGP</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-sm text-start">
                  <thead className="bg-offwhite text-xs text-slate-500 uppercase">
                    <tr>
                      <th className="p-4 text-start">{t.portal.payments.installment}</th>
                      <th className="p-4 text-start">{t.portal.payments.dueDate}</th>
                      <th className="p-4 text-start">{t.portal.payments.amount}</th>
                      <th className="p-4 text-start">{t.portal.payments.status}</th>
                      <th className="p-4 text-start no-print">{t.portal.payments.receipt}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {unit.payments.map((p) => (
                      <tr key={p.id}>
                        <td className="p-4 font-bold text-navy">{p.label[lang]}</td>
                        <td className="p-4 text-slate-600">{p.date}</td>
                        <td className="p-4 font-semibold">{p.amount.toLocaleString()}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            p.status === "paid" ? "bg-emerald-100 text-emerald-800" :
                            p.status === "upcoming" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                          }`}>
                            {t.portal.payments[p.status]}
                          </span>
                        </td>
                        <td className="p-4 no-print">
                          {p.status === "paid" && (
                            <button onClick={() => window.print()} className="text-xs font-bold text-gold-dark hover:underline cursor-pointer">
                              {t.portal.payments.downloadReceipt}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === "construction" && (
            <div className="space-y-6">
              <h1 className="font-serif text-2xl font-bold text-navy">{t.portal.construction.title}</h1>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-navy">{t.portal.construction.overall}</span>
                  <span className="font-serif text-2xl font-bold text-gold-dark">{unit.overallProgress}%</span>
                </div>
                <div className="space-y-3">
                  {unit.progressBars.map((b, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>{b.label[lang]}</span>
                        <span>{b.pct}%</span>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-navy rounded-full" style={{ width: `${b.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === "documents" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h1 className="font-serif text-2xl font-bold text-navy">{t.portal.documents.title}</h1>
                <input
                  value={docSearch}
                  onChange={(e) => setDocSearch(e.target.value)}
                  placeholder={t.portal.documents.searchPlaceholder}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {unit.documents
                  .filter((d) => d.name[lang].toLowerCase().includes(docSearch.toLowerCase()))
                  .map((d) => (
                    <div key={d.id} className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-offwhite text-navy border border-slate-200">{d.type}</span>
                        <h3 className="font-bold text-navy text-sm mt-2">{d.name[lang]}</h3>
                        <p className="text-xs text-slate-400 mt-1">{d.date} • {d.size}</p>
                      </div>
                      <button onClick={() => window.print()} className="bg-navy text-gold text-xs font-bold px-3 py-2 rounded-lg cursor-pointer">
                        {t.portal.documents.download}
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {activeSection === "maintenance" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <h2 className="font-serif text-xl font-bold text-navy mb-4">{t.portal.maintenance.newTicket}</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setTickets([
                      { id: `TK-${120 + tickets.length}`, category: newTicket.category, subject: newTicket.subject, status: "Open", date: "2026-12-08" },
                      ...tickets,
                    ]);
                    setNewTicket({ category: "Plumbing", subject: "", description: "" });
                  }}
                  className="space-y-4"
                >
                  <select
                    value={newTicket.category}
                    onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                  >
                    <option>Plumbing</option>
                    <option>Electrical</option>
                    <option>HVAC</option>
                    <option>Finishing</option>
                  </select>
                  <input
                    required
                    value={newTicket.subject}
                    onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                    placeholder={t.portal.maintenance.subject}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                  <textarea
                    rows="3"
                    value={newTicket.description}
                    onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                    placeholder={t.portal.maintenance.description}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                  <button type="submit" className="w-full bg-gold text-navy font-bold py-3 rounded-lg cursor-pointer">
                    {t.portal.maintenance.submit}
                  </button>
                </form>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
                <h2 className="font-serif text-xl font-bold text-navy mb-2">{t.portal.maintenance.myTickets}</h2>
                {tickets.map((tk) => (
                  <div key={tk.id} className="p-4 rounded-xl bg-offwhite border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-navy">{tk.id} — {tk.subject}</div>
                      <div className="text-[11px] text-slate-500">{tk.category} • {tk.date}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">{tk.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "messages" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col h-96">
                <h2 className="font-serif text-lg font-bold text-navy mb-3">{t.portal.messages.supportChat}</h2>
                <div className="flex-1 overflow-y-auto space-y-3 mb-3">
                  {messages.map((m, i) => (
                    <div key={i} className={`p-3 rounded-xl text-xs max-w-[80%] ${
                      m.sender === "user" ? "bg-navy text-white ms-auto" : "bg-offwhite text-navy border border-slate-200"
                    }`}>
                      <div>{m.text}</div>
                      <div className="text-[10px] opacity-60 mt-1">{m.time}</div>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!chatInput.trim()) return;
                    setMessages([...messages, { sender: "user", text: chatInput, time: "Just now" }]);
                    setChatInput("");
                  }}
                  className="flex gap-2"
                >
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={t.portal.messages.typeMessage}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <button type="submit" className="bg-gold text-navy font-bold px-4 py-2 rounded-lg text-sm cursor-pointer">
                    {t.portal.messages.send}
                  </button>
                </form>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
                <h2 className="font-serif text-lg font-bold text-navy mb-2">{t.portal.messages.announcements}</h2>
                <div className="p-4 rounded-xl bg-offwhite border border-slate-200">
                  <div className="text-xs font-bold text-gold-dark">Shores – North Coast</div>
                  <div className="text-sm font-bold text-navy mt-1">Summer 2027 Beach Club & Lagoon Readiness</div>
                  <p className="text-xs text-slate-600 mt-1">Phase 1 lagoon filling is scheduled for Q1 2027 ahead of summer handover.</p>
                </div>
                <div className="p-4 rounded-xl bg-offwhite border border-slate-200">
                  <div className="text-xs font-bold text-gold-dark">Marina Flowers</div>
                  <div className="text-sm font-bold text-navy mt-1">Annual Landscaping & Pool Maintenance</div>
                  <p className="text-xs text-slate-600 mt-1">All 12 resort pools are undergoing seasonal inspection and upgrade.</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
