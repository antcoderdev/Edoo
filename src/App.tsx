import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  ExternalLink, 
  LayoutGrid, 
  List, 
  Globe, 
  ChevronRight, 
  Zap,
  Filter,
  ArrowUpRight,
  Trophy,
  Users,
  Menu,
  X
} from "lucide-react";
import { DOMAINS, DATA_BY_DOMAIN } from "./constants";
import { AppLink, CategoryItem, DomainType } from "./types";

export default function App() {
  const [currentDomain, setCurrentDomain] = useState<DomainType>("tech");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeDomain = useMemo(() => 
    DOMAINS.find(d => d.id === currentDomain) || DOMAINS[0]
  , [currentDomain]);

  const filteredData = useMemo(() => {
    let result = DATA_BY_DOMAIN[currentDomain] || [];

    if (selectedItem) {
      result = result.filter(g => g.id === selectedItem);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.map(giant => ({
        ...giant,
        apps: giant.apps.filter(app => 
          app.name.toLowerCase().includes(query) || 
          app.description.toLowerCase().includes(query) ||
          app.category.toLowerCase().includes(query)
        )
      })).filter(giant => giant.apps.length > 0);
    }

    return result;
  }, [searchQuery, selectedItem, currentDomain]);

  const allCategories = useMemo(() => {
    const categories = new Set<string>();
    (DATA_BY_DOMAIN[currentDomain] || []).forEach(item => {
      item.apps.forEach(app => categories.add(app.category));
    });
    return Array.from(categories).sort();
  }, [currentDomain]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                E
              </div>
              <span className="text-xl font-bold tracking-tight">Edoo</span>
            </div>

            <nav className="flex-1 max-w-md mx-8 hidden lg:flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
              {DOMAINS.map((domain) => {
                const Icon = domain.id === "tech" ? Zap : domain.id === "countries" ? Globe : domain.id === "sports" ? Trophy : Users;
                return (
                  <button
                    key={domain.id}
                    onClick={() => {
                      setCurrentDomain(domain.id);
                      setSelectedItem(null);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      currentDomain === domain.id 
                        ? "bg-white text-blue-600 shadow-sm" 
                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {domain.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex-1 max-w-md mx-4 hidden md:block lg:mx-8">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent border focus:bg-white focus:border-blue-500 rounded-full text-sm transition-all outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <div className="flex bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-md transition-all ${viewMode === "grid" ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded-md transition-all ${viewMode === "list" ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Domaines</p>
                  <div className="grid grid-cols-1 gap-1">
                    {DOMAINS.map((domain) => {
                      const Icon = domain.id === "tech" ? Zap : domain.id === "countries" ? Globe : domain.id === "sports" ? Trophy : Users;
                      return (
                        <button
                          key={domain.id}
                          onClick={() => {
                            setCurrentDomain(domain.id);
                            setSelectedItem(null);
                            setIsMobileMenuOpen(false);
                          }}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                            currentDomain === domain.id 
                              ? "bg-blue-50 text-blue-600" 
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          {domain.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="md:hidden space-y-2">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Recherche</p>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Rechercher..."
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border-transparent border focus:bg-white focus:border-blue-500 rounded-xl text-sm transition-all outline-none"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 mb-4"
          >
            {activeDomain.label}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto mb-8"
          >
            {activeDomain.description}
          </motion.p>

          {/* Quick Filters */}
          <div className="flex overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap justify-start sm:justify-center gap-3 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              onClick={() => setSelectedItem(null)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${!selectedItem ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
            >
              Tous
            </button>
            {(DATA_BY_DOMAIN[currentDomain] || []).map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap flex items-center gap-2 transition-all ${selectedItem === item.id ? "bg-white border-2 border-blue-500 text-blue-600 shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
              >
                <img src={item.logo} alt={item.name} className="w-5 h-5 rounded-sm object-contain" referrerPolicy="no-referrer" />
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-16">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <section key={item.id} className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 pb-6 gap-6">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md bg-white border border-gray-100"
                    >
                      <img src={item.logo} alt={item.name} className="w-8 h-8" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{item.name}</h2>
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[10px] font-bold rounded-md uppercase tracking-wider border border-gray-200">
                          {item.country}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 font-medium">{item.apps.length} services répertoriés</p>
                    </div>
                  </div>
                  
                  <div className="flex-1 max-w-2xl">
                    <div className="bg-blue-50/50 border border-blue-100/50 rounded-xl p-4">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-1 flex items-center gap-1.5">
                        <Zap className="w-3 h-3" /> Historique
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed italic">
                        "{item.history}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" : "space-y-3"}>
                  <AnimatePresence mode="popLayout">
                    {item.apps.map((app) => (
                      <motion.a
                        key={app.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group relative flex ${viewMode === "grid" ? "flex-col p-5" : "items-center p-4"} bg-white border border-gray-200 rounded-2xl hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300`}
                      >
                        <div className={`${viewMode === "grid" ? "mb-4" : "mr-4"} w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors overflow-hidden border border-gray-100`}>
                          {app.icon ? (
                            <img src={app.icon} alt={app.name} className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                          ) : (
                            <Globe className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{app.name}</h3>
                            <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                          </div>
                          <p className="text-sm text-gray-500 line-clamp-2 mb-3">{app.description}</p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                            {app.category}
                          </span>
                        </div>
                      </motion.a>
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            ))
          ) : (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Aucun résultat trouvé</h3>
              <p className="text-gray-500">Essayez d'ajuster votre recherche ou vos filtres.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedItem(null); }}
                className="mt-6 text-blue-600 font-medium hover:underline"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">
                  E
                </div>
                <span className="text-lg font-bold">Edoo</span>
              </div>
              <p className="text-sm text-gray-500">
                L'annuaire ultime des services technologiques. Accès direct, sans détour.
              </p>
            </div>
            <div className="flex justify-center gap-8">
              <a href="#" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">À propos</a>
              <a href="#" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">Confidentialité</a>
              <a href="#" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">Contact</a>
            </div>
            <div className="text-right text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Edoo. Tous droits réservés.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
