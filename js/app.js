const { useState, useEffect } = React;

const App = () => {
  const [lang, setLang] = useState("en");
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, "") || "/");
  const [authUnit, setAuthUnit] = useState(null);

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash.replace(/^#/, "") || "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
  };

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));
  const t = window.EL_AMAR_I18N[lang];

  // Portal routes
  if (route.startsWith("/portal")) {
    if (!authUnit || route === "/portal/login") {
      return (
        <window.PortalLoginPage
          lang={lang}
          toggleLang={toggleLang}
          navigate={navigate}
          t={t}
          onLogin={(code) => {
            setAuthUnit(code);
            navigate("/portal/my-unit");
          }}
        />
      );
    }

    const section = route.split("/")[2] || "my-unit";
    return (
      <window.PortalDashboard
        unitCode={authUnit}
        section={section}
        lang={lang}
        toggleLang={toggleLang}
        navigate={navigate}
        t={t}
        onSwitchUnit={(code) => setAuthUnit(code)}
        onLogout={() => {
          setAuthUnit(null);
          navigate("/portal/login");
        }}
      />
    );
  }

  // Public Corporate Website routes
  const renderPublicPage = () => {
    if (route === "/" || route === "") {
      return <window.HomePage lang={lang} navigate={navigate} t={t} />;
    }
    if (route === "/about") {
      return <window.AboutPage lang={lang} t={t} />;
    }
    if (route === "/projects") {
      return <window.ProjectsPage lang={lang} navigate={navigate} t={t} />;
    }
    if (route.startsWith("/projects/")) {
      const slug = route.replace("/projects/", "");
      return <window.ProjectDetailPage slug={slug} lang={lang} navigate={navigate} t={t} />;
    }
    if (route === "/faq") {
      return <window.FaqPage lang={lang} t={t} />;
    }
    if (route === "/contact") {
      return <window.ContactPage lang={lang} t={t} />;
    }
    return <window.HomePage lang={lang} navigate={navigate} t={t} />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <window.TopUtilityBar lang={lang} toggleLang={toggleLang} t={t} />
      <window.MainHeader route={route} navigate={navigate} t={t} />
      <main className="flex-1">{renderPublicPage()}</main>
      <window.Footer navigate={navigate} t={t} />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
