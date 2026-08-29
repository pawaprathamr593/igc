import { Link } from "react-router-dom";
import {
  Users,
  Package,
  Boxes,
  ClipboardList,
  ShoppingCart,
  Receipt,
  FileMinus,
  FilePlus,
  FileText,
  Truck,
  Database,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const modules = [
    {
      title: "Supplier Management",
      desc: "Manage supplier onboarding, compliance verification, KYC, and mapping.",
      link: "/supplier-management",
      icon: <Users size={22} className="text-purple" />,
      tag: "Sourcing"
    },
    {
      title: "Product Management",
      desc: "Manage product catalogs, technical specs, clarity documents, and suppliers.",
      link: "/product-management",
      icon: <Package size={22} className="text-blue" />,
      tag: "Sourcing"
    },
    {
      title: "Bulk Sourcing",
      desc: "Manage bulk sourcing targets, buyer assignments, progress tracking, and fulfillment.",
      link: "/bulk-sourcing",
      icon: <Boxes size={22} className="text-teal" />,
      tag: "Sourcing"
    },
    {
      title: "Case-to-Case Procurement",
      desc: "Manage 6-stage end-to-end procurement journeys for individual requirements.",
      link: "/case-to-case-procurement",
      icon: <ClipboardList size={22} className="text-amber" />,
      tag: "Sourcing"
    },
    {
      title: "Purchase Order",
      desc: "Create and track purchase orders with/without shipment, Zoho sync & e-signature.",
      link: "/purchase-order",
      icon: <ShoppingCart size={22} className="text-indigo" />,
      tag: "Purchase"
    },
    {
      title: "Supplier Invoice",
      desc: "Process supplier bills, 3-way matching with POs and delivery notes, and payments.",
      link: "/supplier-invoice",
      icon: <Receipt size={22} className="text-rose" />,
      tag: "Purchase"
    },
    {
      title: "Debit Note",
      desc: "Issue debit adjustments for short shipments, price discrepancies, and returns.",
      link: "/debit-note",
      icon: <FileMinus size={22} className="text-amber" />,
      tag: "Returns"
    },
    {
      title: "Credit Note",
      desc: "Manage vendor credit memos, annual volume rebates, and settlements.",
      link: "/credit-note",
      icon: <FilePlus size={22} className="text-emerald" />,
      tag: "Returns"
    },
    {
      title: "Remittance Vault",
      desc: "Access multi-party trade documents, FIRC certificates, and payment proof.",
      link: "/remittance-vault",
      icon: <FileText size={22} className="text-cyan" />,
      tag: "Evidence"
    },
    {
      title: "Shipment 360",
      desc: "Track domestic and international cargo milestones, containers, and waybills.",
      link: "/shipment-360",
      icon: <Truck size={22} className="text-blue" />,
      tag: "Logistics"
    },
    {
      title: "Master Data",
      desc: "Central repository for suppliers, product master, categories, and tax rates.",
      link: "/master",
      icon: <Database size={22} className="text-purple" />,
      tag: "System"
    }
  ];

  return (
    <div className="idims-home-page" style={{ padding: "28px 36px", maxWidth: "1540px", margin: "0 auto" }}>
      {/* ================= HERO BANNER ================= */}
      <section className="cstrip" style={{ padding: "28px 32px", marginBottom: "28px" }}>
        <div className="cstrip__accent" style={{ width: "6px" }}></div>
        <div className="cstrip__glow"></div>

        <div className="cstrip__left" style={{ gap: "20px" }}>
          <div className="cstrip__avatar" style={{ width: "56px", height: "56px", fontSize: "24px", fontWeight: "800" }}>
            I
          </div>

          <div>
            <div className="cstrip__title" style={{ fontSize: "22px" }}>
              IDIMS — Contract Lifecycle & Procurement Management
            </div>
            <div className="cstrip__sub" style={{ fontSize: "14px", marginTop: "4px" }}>
              Unified enterprise platform for Sourcing, Purchase Orders, Invoices, Remittance Vault, and Logistics Tracking.
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUICK ACCESS MODULES ================= */}
      <section className="idims-quick-section">
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0F172A" }}>Procure to Pay (P2P) & GTS Modules</h2>
          <p style={{ fontSize: "13px", color: "#64748B" }}>Select a module below to view live data and manage procurement workflows.</p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "18px"
          }}
        >
          {modules.map((m) => (
            <Link
              key={m.link}
              to={m.link}
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "14px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 1px 3px rgba(15,23,42,0.04)",
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(124,58,237,0.08), 0 2px 6px rgba(0,0,0,0.04)";
                e.currentTarget.style.borderColor = "#C4B5FD";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 1px 3px rgba(15,23,42,0.04)";
                e.currentTarget.style.borderColor = "#E2E8F0";
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "10px",
                      background: "#F8FAFC",
                      border: "1px solid #EEF2F6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {m.icon}
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      padding: "3px 8px",
                      borderRadius: "6px",
                      background: "#F1F5F9",
                      color: "#475569",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px"
                    }}
                  >
                    {m.tag}
                  </span>
                </div>

                <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#0F172A", marginBottom: "6px" }}>
                  {m.title}
                </h3>
                <p style={{ fontSize: "12.5px", color: "#64748B", lineHeight: "1.45" }}>
                  {m.desc}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "18px",
                  paddingTop: "12px",
                  borderTop: "1px solid #F1F5F9",
                  fontSize: "12.5px",
                  fontWeight: "600",
                  color: "#7C3AED"
                }}
              >
                <span>Open Module</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
