"use client";

import { useEffect, useRef, useState } from "react";

import { AgendaScreen } from "@/components/system/agenda-screen";
import { AgroDashboardScreen } from "@/components/system/agro-dashboard-screen";
import { isAgroView } from "@/components/system/agro-dashboard-data";
import { ClientsScreen } from "@/components/system/clients-screen";
import { UsersScreen } from "@/components/system/users-screen";
import { PilotsScreen } from "@/components/system/pilots-screen";
import { EquipmentScreen } from "@/components/system/equipment-screen";
import { VehiclesScreen } from "@/components/system/vehicles-screen";
import { MapsScreen } from "@/components/system/maps-screen";
import { ManagementDashboardScreen } from "@/components/system/management-dashboard-screen";
import { NotificationsScreen } from "@/components/system/notifications-screen";
import { OsHistoryScreen } from "@/components/system/os-history-screen";
import { ReportsScreen } from "@/components/system/reports-screen";
import { SystemModuleScreen } from "@/components/system/system-module-screen";
import { agroNavigation, uvisNavigation } from "@/components/system/system-navigation";
import { SystemPageTitle } from "@/components/system/system-page-title";

const implementedUvisScreens = new Set([
  "Dashboard",
  "Histórico OS",
  "Notificações",
  "Relatórios",
  "Agenda",
  "Clientes",
  "Usuário",
  "Pilotos",
  "Equipamentos",
  "Veículos",
  "Mapas",
]);

export function SystemMockup() {
  // Estado do MODO: 'uvis' (Prefeitura/Urbano) ou 'agro' (Agrícola)
  const [mode, setMode] = useState<"uvis" | "agro">("uvis");
  const [colorMode, setColorMode] = useState<"light" | "dark">("light");
  const isAgro = mode === "agro";
  const isDark = colorMode === "dark";
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const accentStrong = isAgro ? "#607d3f" : "#0879b9";

  // Navegação da Sidebar
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [notificationCount, setNotificationCount] = useState(36);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const navItems = isAgro ? agroNavigation : uvisNavigation;
  const visibleNavItems = navItems.flatMap((item) => [
    { ...item, isSubitem: false },
    ...(item.children && expandedGroup === item.label ? item.children.map((child) => ({ ...child, isSubitem: true })) : []),
  ]);

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, left: 0 });
  }, [activeNav, mode]);

  const navigateTo = (screen: string) => {
    setActiveNav(screen);
    setMobileMenuOpen(false);
    setExpandedGroup(agroNavigation.find((item) => item.children?.some((child) => child.label === screen))?.label ?? null);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    mobileMenuButtonRef.current?.focus({ preventScroll: true });
  };

  return (
    <section className="platform section" id="plataforma" aria-labelledby="platform-title">
      <div className="container">
        <div className="platform-heading" id="tecnologia" data-reveal>
          <div>
            <span className="kicker">Software desenvolvido pela IJA</span>
            <h2 id="platform-title">IJA System</h2>
            <p className="platform-heading__subtitle">Gestão das operações em campo.</p>
          </div>
          <p className="platform-heading__description">Solicitações, equipes, equipamentos e relatórios no mesmo sistema. Veja a demonstração dos módulos para saúde pública e agricultura.</p>
        </div>

        <div className="platform-demo-toolbar" data-reveal>
          <div className="platform-segments" role="group" aria-label="Selecionar segmento">
            <button
              type="button"
              aria-pressed={!isAgro}
              onClick={() => {
                setMode("uvis");
                navigateTo("Dashboard");
              }}
            >
              Prefeitura (UVIS)
            </button>

            <button
              type="button"
              aria-pressed={isAgro}
              onClick={() => {
                setMode("agro");
                navigateTo("Dashboard");
              }}
            >
                Agro
            </button>
          </div>
          <p className="platform-demo-note">Demonstração interativa · Dados de exemplo</p>
        </div>

        {/* CENTRO DA TELA: MOCKUP INTERATIVO */}
        <div
          className="system-mockup"
          data-system-theme={isAgro ? "agro" : "uvis"}
          data-color-mode={colorMode}
          data-reveal
          aria-label="Demonstração do painel"
        >
          <div
            className="dashboard-glow"
            aria-hidden="true"
            style={{
              background: isAgro
                ? "radial-gradient(circle, rgba(127,159,85,0.22), transparent 60%)"
                : "radial-gradient(circle, rgba(0,136,232,0.2), transparent 60%)",
            }}
          />
          
          <div
            className={`system-window ${mobileMenuOpen ? "has-mobile-menu" : ""}`}
            data-system-theme={isAgro ? "agro" : "uvis"}
            data-color-mode={colorMode}
            onKeyDown={(event) => {
              if (event.key === "Escape" && mobileMenuOpen) {
                event.stopPropagation();
                closeMobileMenu();
              }
            }}
          >
            <header className="system-browserbar mockup-topbar">
              <div className="mockup-topbar__identity">
                <button
                  className="mockup-menu-button mockup-menu-button--desktop"
                  type="button"
                  aria-label={sidebarCollapsed ? "Expandir menu" : "Recolher menu"}
                  onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
                >
                  <span /><span /><span />
                </button>

                <button
                  ref={mobileMenuButtonRef}
                  className="mockup-menu-button mockup-menu-button--mobile"
                  type="button"
                  aria-label={mobileMenuOpen ? "Fechar menu do sistema" : "Abrir menu do sistema"}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mockup-mobile-navigation"
                  onClick={() => setMobileMenuOpen((open) => !open)}
                >
                  <span /><span /><span />
                </button>

                <div className={`mockup-brand ${isAgro ? "mockup-brand--agro" : "mockup-brand--ocean"}`} aria-label={isAgro ? "IJA System Agro" : "IJA System (Prefeituras)"}>
                  <span className="mockup-brand__mark">{isAgro ? "IJA" : "IJA"}</span>
                  <strong>{isAgro ? <>IJA System<small>AGRO</small></> : "IJA System (Prefeituras)"}</strong>
                </div>
              </div>

              <div className="mockup-topbar__actions">
                <button
                  className="mockup-theme-toggle"
                  type="button"
                  aria-label={isDark ? "Ativar tema claro no sistema" : "Ativar tema escuro no sistema"}
                  aria-pressed={isDark}
                  title={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
                  onClick={() => setColorMode((current) => current === "light" ? "dark" : "light")}
                >
                  <span className="mockup-theme-toggle__icon" aria-hidden="true">{isDark ? "☀" : "☾"}</span>
                  <span className="mockup-theme-toggle__label">{isDark ? "Tema claro" : "Tema escuro"}</span>
                </button>

                <button className="system-profile mockup-profile" type="button" aria-label={isAgro ? "Perfil do gestor Agro" : "Perfil da Prefeitura"}>
                  <span aria-hidden="true">●</span>
                  <i aria-hidden="true">⌄</i>
                </button>
              </div>
            </header>

            <div className="mockup-mobile-location">
              <span role="status">{activeNav}</span>
              <small>Demonstração</small>
            </div>

            <nav
              className="mockup-mobile-navigation"
              id="mockup-mobile-navigation"
              aria-label="Menu do sistema no celular"
              hidden={!mobileMenuOpen}
            >
              <p>Escolha uma área</p>
              {visibleNavItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={item.isSubitem ? "is-subitem" : ""}
                  aria-current={activeNav === item.label ? "page" : undefined}
                  aria-expanded={item.children ? expandedGroup === item.label : undefined}
                  onClick={() => {
                    if (item.children) {
                      setExpandedGroup((current) => current === item.label ? null : item.label);
                      return;
                    }
                    navigateTo(item.label);
                    mobileMenuButtonRef.current?.focus({ preventScroll: true });
                  }}
                >
                  <i className="mockup-nav__icon" aria-hidden="true">{item.icon}</i>
                  <span>{item.label}</span>
                  {item.children ? <span className="mockup-nav__chevron" aria-hidden="true">{expandedGroup === item.label ? "⌃" : "⌄"}</span> : null}
                  {item.badge ? <small>{item.badge === "notifications" ? notificationCount : item.badge}</small> : null}
                </button>
              ))}
            </nav>

            <div className={`system-shell mockup-shell ${sidebarCollapsed ? "is-sidebar-collapsed" : ""}`}>
              {/* SIDEBAR */}
              <aside className="system-sidebar mockup-sidebar">
                <div>
                  <nav className="mockup-nav" aria-label="Menu do sistema">
                    {visibleNavItems.filter((item) => !sidebarCollapsed || !item.isSubitem).map((item) => (
                      <button
                        type="button"
                        key={item.label}
                        className={`mockup-nav__item ${activeNav === item.label ? "is-active" : ""} ${item.isSubitem ? "is-subitem" : ""} ${item.children ? "is-group" : ""} ${item.children?.some((child) => child.label === activeNav) ? "has-active-child" : ""}`}
                        aria-current={activeNav === item.label ? "page" : undefined}
                        aria-expanded={item.children ? !sidebarCollapsed && expandedGroup === item.label : undefined}
                        title={sidebarCollapsed ? item.label : undefined}
                        onClick={() => {
                          if (item.children) {
                            setSidebarCollapsed(false);
                            setExpandedGroup((current) => !sidebarCollapsed && current === item.label ? null : item.label);
                          } else navigateTo(item.label);
                        }}
                      >
                        <i className="mockup-nav__icon" aria-hidden="true">{item.icon}</i>
                        <span className="mockup-nav__label">{item.label}</span>
                        {item.children ? <span className="mockup-nav__chevron" aria-hidden="true">{expandedGroup === item.label ? "⌃" : "⌄"}</span> : null}
                        {item.badge && (
                          <small className={item.badge === "LIVE" ? "is-live" : ""}>
                            {item.badge === "notifications" ? notificationCount : item.badge}
                          </small>
                        )}
                      </button>
                    ))}
                  </nav>
                </div>
                <div className="system-operator mockup-operator">
                  <span>AD</span>
                  <p><strong>Admin</strong><small>{isAgro ? "Engenheiro Agrônomo" : "Administrador"}</small></p>
                </div>
              </aside>

              {/* CONTEÚDO PRINCIPAL DO MOCKUP */}
              <div className="system-content" ref={contentRef}>
                {!isAgro && activeNav === "Histórico OS" ? <OsHistoryScreen onNavigate={navigateTo} /> : null}
                {!isAgro && activeNav === "Notificações" ? (
                  <NotificationsScreen
                    notificationCount={notificationCount}
                    onNavigate={navigateTo}
                    onNotificationCountChange={setNotificationCount}
                  />
                ) : null}
                
                {!isAgro && activeNav === "Dashboard" ? <ManagementDashboardScreen /> : null}

                {!isAgro && activeNav === "Relatórios" ? <ReportsScreen /> : null}

                {!isAgro && activeNav === "Agenda" ? <AgendaScreen /> : null}

                {!isAgro && activeNav === "Clientes" ? <ClientsScreen onNavigate={navigateTo} /> : null}

                {!isAgro && activeNav === "Usuário" ? <UsersScreen onNavigate={navigateTo} /> : null}

                {!isAgro && activeNav === "Pilotos" ? <PilotsScreen onNavigate={navigateTo} /> : null}

                {!isAgro && activeNav === "Equipamentos" ? <EquipmentScreen /> : null}

                {!isAgro && activeNav === "Veículos" ? <VehiclesScreen onNavigate={navigateTo} /> : null}

                {!isAgro && activeNav === "Mapas" ? <MapsScreen /> : null}

                {isAgro && (activeNav === "Dashboard" || isAgroView(activeNav)) ? <AgroDashboardScreen screen={activeNav} onNavigate={navigateTo} /> : null}

                {/* MODO AGRO - TALHÕES E LAVOURA */}
                {isAgro && activeNav === "Talhões & Lavoura" && (
                  <div>
                    <header className="system-content__header system-page-header">
                      <SystemPageTitle icon="◇" id="agro-fields-title" eyebrow="Agricultura de Precisão" title={activeNav} />
                      <div className="system-actions">
                        <button type="button">▤ Exportar NDVI</button>
                        <button className="is-primary" type="button">＋ Novo Voo Agro</button>
                      </div>
                    </header>

                    <div className="system-section-title"><span aria-hidden="true">🌱</span> Status da Lavoura / Safra 2026</div>

                    <div className="agro-overview-grid" style={{ display: "grid", gridTemplateColumns: "var(--agro-columns, 1.2fr 1fr)", gap: "1rem", marginTop: "1rem" }}>
                      <div style={{ background: "#fff", padding: "1rem", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <strong style={{ fontSize: "0.9rem", color: "#1e293b" }}>Talhão 04 — Milho</strong>
                          <span style={{ background: "#10b98122", color: "#10b981", padding: "2px 8px", borderRadius: "10px", fontSize: "0.65rem", fontWeight: "bold" }}>Voo Concluído</span>
                        </div>
                        <small style={{ color: "#64748b", display: "block", marginTop: "0.2rem" }}>Área Total: 142 Hectares | Vazão: 10 L/ha</small>

                        <div style={{ marginTop: "1rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                          <div style={{ background: "#f8fafc", padding: "0.5rem", borderRadius: "6px" }}>
                            <span style={{ fontSize: "0.6rem", color: "#64748b" }}>Área Aplicada</span>
                            <strong style={{ display: "block", fontSize: "1rem", color: "#0f172a" }}>100% (142 ha)</strong>
                          </div>
                          <div style={{ background: "#f8fafc", padding: "0.5rem", borderRadius: "6px" }}>
                            <span style={{ fontSize: "0.6rem", color: "#64748b" }}>Produto Utilizado</span>
                            <strong style={{ display: "block", fontSize: "0.85rem", color: "#0f172a" }}>Fungicida Sítio</strong>
                          </div>
                        </div>
                      </div>

                      <div style={{ background: "#fff", padding: "1rem", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                        <strong style={{ fontSize: "0.85rem", color: "#1e293b" }}>Resumo da Frota Agrícola</strong>
                        <div style={{ marginTop: "0.6rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", borderBottom: "1px solid #f1f5f9", paddingBottom: "4px" }}>
                            <span>🛸 Drone Agrícola T40</span>
                            <strong style={{ color: "#10b981" }}>Em Aplicação</strong>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", borderBottom: "1px solid #f1f5f9", paddingBottom: "4px" }}>
                            <span>🛸 Drone Mapeamento RTK</span>
                            <strong style={{ color: accentStrong }}>Standby</strong>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem" }}>
                            <span>🚜 Gerador & Base Móvel</span>
                            <strong style={{ color: "#10b981" }}>Operacional</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="system-stats" style={{ marginTop: "1rem" }}>
                      <div><span>Hectares Pulverizados</span><strong>1.480 ha</strong><i>Este mês</i></div>
                      <div><span>Economia de Água</span><strong>90%</strong><i>Vs. Trator</i></div>
                      <div><span>Amassamento da Lavoura</span><strong>0%</strong><i>Aplicação Aérea</i></div>
                    </div>
                  </div>
                )}

                {!isAgro && !implementedUvisScreens.has(activeNav) ? (
                  <SystemModuleScreen key={`uvis-${activeNav}`} mode="uvis" screen={activeNav} />
                ) : null}

                {isAgro && activeNav !== "Talhões & Lavoura" && activeNav !== "Dashboard" && !isAgroView(activeNav) ? (
                  <SystemModuleScreen key={`agro-${activeNav}`} mode="agro" screen={activeNav} />
                ) : null}
              </div>
            </div>
          </div>

        </div>
        <p className="platform-demo-caption">
          {isAgro
            ? "No módulo Agro, explore os talhões, os clientes e os registros de aplicação."
            : "No módulo UVIS, explore as solicitações, as equipes e os registros das ações de saúde pública."}
        </p>

      </div>
    </section>
  );
}
