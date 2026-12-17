export type NavSubItem = {
  title: string;
  desc?: string;
  badge?: "Free" | "Pro";
  href: string;
  icon: string;
  tint?: "green" | "purple" | "cream" | "red";
};

export type NavMenu = {
  label: string;
  href: string;
  cols: 1 | 2;
  width: string; // tailwind fixed-width class for the panel
  widthPx: number; // same width in px, for on-screen clamping
  items: NavSubItem[];
};

// Mega-menus shown from the header nav. Product, Outlet types and Resources
// mirror the design; Add-ons lists the integrations the product already names.
export const NAV_MENUS: NavMenu[] = [
  {
    label: "Product",
    href: "#features",
    cols: 2,
    width: "w-[720px]",
    widthPx: 720,
    items: [
      { title: "Billing & POS", desc: "GST bills, UPI, works offline", href: "#features", icon: "billing", tint: "green" },
      { title: "Kitchen display", desc: "KOTs on screen, late ones turn red", href: "#features", icon: "kitchen", tint: "cream" },
      { title: "Waiter app", badge: "Free", desc: "Free on every waiter's phone", href: "#roles", icon: "waiter", tint: "purple" },
      { title: "Stock & recipes", desc: "Stock that counts itself", href: "#features", icon: "stock", tint: "green" },
      { title: "Online orders", badge: "Pro", desc: "Swiggy & Zomato on one screen", href: "#features", icon: "bag", tint: "red" },
      { title: "QR ordering", badge: "Pro", desc: "Guests order and pay at the table", href: "#features", icon: "qr", tint: "purple" },
      { title: "Reports & alerts", desc: "Leakage, cash and sales on your phone", href: "#features", icon: "chart", tint: "green" },
      { title: "Central menu", desc: "One menu, every outlet", href: "#features", icon: "menu", tint: "cream" },
      { title: "Loyalty & reviews", badge: "Pro", desc: "Points, vouchers, Google reviews", href: "#features", icon: "star", tint: "red" },
      { title: "Offline billing", desc: "Keeps billing without internet", href: "#features", icon: "wifioff", tint: "green" },
    ],
  },
  {
    label: "Add-ons",
    href: "#roles",
    cols: 2,
    width: "w-[560px]",
    widthPx: 560,
    items: [
      { title: "UPI & cards", desc: "Paytm, PhonePe, GPay, cards", href: "#features", icon: "card", tint: "green" },
      { title: "Swiggy & Zomato", desc: "Orders on one screen", href: "#features", icon: "bag", tint: "red" },
      { title: "Tally & Zoho Books", desc: "Bills export, GST-ready", href: "#features", icon: "book", tint: "cream" },
      { title: "WhatsApp reports", desc: "Daily numbers at 10 pm", href: "#features", icon: "whatsapp", tint: "green" },
      { title: "Printers & hardware", desc: "Works with your printer", href: "#features", icon: "printer", tint: "purple" },
      { title: "GST & e-invoicing", desc: "GST-ready invoices", href: "#features", icon: "doc", tint: "cream" },
    ],
  },
  {
    label: "Outlet types",
    href: "#contact",
    cols: 2,
    width: "w-[640px]",
    widthPx: 640,
    items: [
      { title: "Cafés & chai bars", href: "#contact", icon: "cup", tint: "cream" },
      { title: "QSR", href: "#contact", icon: "burger", tint: "green" },
      { title: "Fine dine", href: "#contact", icon: "dome", tint: "purple" },
      { title: "Dhaba & thali", href: "#contact", icon: "bowl", tint: "red" },
      { title: "Cloud kitchen", href: "#contact", icon: "cloud", tint: "green" },
      { title: "Food court", href: "#contact", icon: "building", tint: "cream" },
      { title: "Bakery & sweets", href: "#contact", icon: "bakery", tint: "purple" },
      { title: "Ice cream & desserts", href: "#contact", icon: "cone", tint: "red" },
      { title: "Pizzeria", href: "#contact", icon: "pizza", tint: "green" },
      { title: "Large chains & franchise", href: "#contact", icon: "network", tint: "cream" },
    ],
  },
  {
    label: "Resources",
    href: "#faq",
    cols: 1,
    width: "w-[380px]",
    widthPx: 380,
    items: [
      { title: "How-to videos", desc: "Short cartoon guides", href: "#roles", icon: "play", tint: "purple" },
      { title: "FAQ", desc: "Questions owners ask", href: "#faq", icon: "question", tint: "green" },
      { title: "Talk to us", desc: "Call or WhatsApp 90792 57275", href: "tel:+919079257275", icon: "chat", tint: "cream" },
    ],
  },
];

const TINTS: Record<NonNullable<NavSubItem["tint"]>, string> = {
  green: "bg-forest/10 text-forest",
  purple: "bg-grape-100 text-grape",
  cream: "bg-sand/50 text-ink/70",
  red: "bg-alert/10 text-alert",
};

function Glyph({ name }: { name: string }): JSX.Element {
  switch (name) {
    case "billing":
      return (<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>);
    case "kitchen":
      return (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>);
    case "waiter":
      return (<><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>);
    case "stock":
      return (<><path d="M3 7l9-4 9 4-9 4-9-4z" /><path d="M3 7v10l9 4 9-4V7" /><path d="M12 11v10" /></>);
    case "bag":
      return (<><path d="M6 7h12l-1 14H7L6 7z" /><path d="M9 7a3 3 0 0 1 6 0" /></>);
    case "qr":
      return (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3M21 14v7h-7" /></>);
    case "chart":
      return (<><path d="M3 21h18" /><rect x="5" y="10" width="3" height="8" rx="0.5" /><rect x="11" y="5" width="3" height="13" rx="0.5" /><rect x="17" y="13" width="3" height="5" rx="0.5" /></>);
    case "menu":
      return (<><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" /></>);
    case "star":
      return (<><path d="M12 3.5l2.6 5.2 5.7.8-4.1 4 1 5.7-5.2-2.7-5.1 2.7 1-5.7-4.2-4 5.8-.8z" /></>);
    case "wifioff":
      return (<><path d="M3 3l18 18M5.5 11.5a9 9 0 0 1 3.5-2.2M12 5a9 9 0 0 1 6.5 2.8M8.5 15.5a5 5 0 0 1 4.5-1.3M12 20h.01" /></>);
    case "card":
      return (<><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>);
    case "book":
      return (<><path d="M5 4h13v16H7a2 2 0 0 1-2-2V4z" /><path d="M9 4v16" /></>);
    case "whatsapp":
      return (<><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.5-1-1 .8c-1.1-.5-2-1.4-2.4-2.5l.8-1-1-1.5c-.5 0-1 .4-1 1z" /></>);
    case "printer":
      return (<><path d="M7 8V3h10v5" /><rect x="4" y="8" width="16" height="8" rx="1.5" /><path d="M7 14h10v6H7z" /></>);
    case "doc":
      return (<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M9 13h6M9 17h4" /></>);
    case "cup":
      return (<><path d="M4 8h13v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z" /><path d="M17 9h2a2 2 0 0 1 0 4h-2" /><path d="M7 3v2M11 3v2" /></>);
    case "burger":
      return (<><path d="M4 10a8 8 0 0 1 16 0H4z" /><path d="M4 14h16M5 18h14" /></>);
    case "dome":
      return (<><path d="M3 18h18" /><path d="M5 18a7 7 0 0 1 14 0" /><path d="M12 7v4" /></>);
    case "bowl":
      return (<><path d="M3 11h18a9 9 0 0 1-18 0z" /><path d="M8 7c0-1 1-1.5 2-1M14 7c0-1 1-1.5 2-1" /></>);
    case "cloud":
      return (<><path d="M6.5 17a4 4 0 0 1 .4-8 5 5 0 0 1 9.4 1A3.5 3.5 0 0 1 16 17H6.5z" /></>);
    case "building":
      return (<><path d="M3 21h18M5 21V8l7-4 7 4v13" /><path d="M9 21v-5h6v5M9 11h.01M15 11h.01" /></>);
    case "bakery":
      return (<><path d="M5 12h14l-1.5 8h-11L5 12z" /><path d="M7 12a5 5 0 0 1 10 0" /></>);
    case "cone":
      return (<><path d="M7.5 9a4.5 4.5 0 0 1 9 0" /><path d="M7.5 9h9l-4.5 11-4.5-11z" /></>);
    case "pizza":
      return (<><path d="M12 3l9 16H3l9-16z" /><circle cx="10" cy="13" r="0.8" /><circle cx="14" cy="14" r="0.8" /><circle cx="12" cy="10" r="0.8" /></>);
    case "network":
      return (<><circle cx="12" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M12 7v5M12 12l-5 5M12 12l5 5" /></>);
    case "play":
      return (<><circle cx="12" cy="12" r="9" /><path d="M10 8.5l6 3.5-6 3.5v-7z" /></>);
    case "question":
      return (<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.2a2.5 2.5 0 1 1 3.4 2.3c-.8.4-1.1.9-1.1 1.8M12 16.5h.01" /></>);
    case "chat":
      return (<><path d="M4 5h16v11H9l-4 4V5z" /><path d="M8 9h8M8 12h5" /></>);
    default:
      return (<circle cx="12" cy="12" r="8" />);
  }
}

export function MenuIcon({ name, tint = "green" }: { name: string; tint?: NavSubItem["tint"] }): JSX.Element {
  return (
    <span className={`grid h-9 w-9 flex-none place-items-center rounded-xl ${TINTS[tint ?? "green"]}`}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <Glyph name={name} />
      </svg>
    </span>
  );
}

export function Badge({ kind }: { kind: "Free" | "Pro" }): JSX.Element {
  return (
    <span
      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
        kind === "Free" ? "bg-forest/10 text-forest" : "bg-grape-100 text-grape"
      }`}
    >
      {kind}
    </span>
  );
}
