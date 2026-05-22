import {
  BarChart3,
  Cloud,
  CreditCard,
  LayoutGrid,
  Package,
  QrCode,
  Smartphone,
  Users,
  UtensilsCrossed,
  ChefHat,
  Truck,
  Building2,
  FileText,
  Coffee,
  Pizza,
  Wine,
  Store,
  Monitor,
  Printer,
  Tablet,
  ScanLine,
  TrendingUp,
  Shield,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Demo", href: "#demo" },
  { label: "Contact", href: "#contact" },
];

export const HERO_ROTATING_WORDS = [
  "Smarter",
  "Faster",
  "Easier",
  "Profitable",
  "Scalable",
];

export const HERO_STATS = [
  { value: "5,000+", label: "Restaurants" },
  { value: "12M+", label: "Orders/Month" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "Rating" },
];

export const QUICK_FEATURES = [
  { title: "Smart Billing", iconKey: "billing" as const, gradient: "bg-gradient-to-br from-coral-500 to-rose-500" },
  { title: "Inventory", iconKey: "inventory" as const, gradient: "bg-gradient-to-br from-orange-500 to-amber-500" },
  { title: "Kitchen Display", iconKey: "kitchen" as const, gradient: "bg-gradient-to-br from-red-500 to-orange-500" },
  { title: "Table Mgmt", iconKey: "table" as const, gradient: "bg-gradient-to-br from-violet-500 to-purple-500" },
  { title: "QR Ordering", iconKey: "qr" as const, gradient: "bg-gradient-to-br from-emerald-500 to-teal-500" },
  { title: "Analytics", iconKey: "analytics" as const, gradient: "bg-gradient-to-br from-indigo-500 to-blue-500" },
  { title: "CRM & Loyalty", iconKey: "crm" as const, gradient: "bg-gradient-to-br from-pink-500 to-rose-500" },
  { title: "Multi Outlet", iconKey: "multi" as const, gradient: "bg-gradient-to-br from-cyan-500 to-blue-500" },
];

export const VALUE_PILLARS = [
  {
    title: "Run Operations Smarter",
    description: "Automate billing, kitchen routing, and inventory from one command center.",
    icon: Zap,
    bg: "bg-violet-50",
    border: "border-violet-100",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
  },
  {
    title: "Grow Revenue Faster",
    description: "AI insights, loyalty programs, and aggregator sync to maximize every order.",
    icon: TrendingUp,
    bg: "bg-mint",
    border: "border-emerald-100",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
  },
  {
    title: "Scale With Confidence",
    description: "Multi-outlet control, enterprise security, and 24/7 support as you expand.",
    icon: Shield,
    bg: "bg-peach-100",
    border: "border-orange-100",
    iconBg: "bg-gradient-to-br from-orange-500 to-coral-500",
  },
];

export const OUTLET_TYPES = [
  { title: "Fine Dine", icon: Wine, description: "Table service, reservations & premium guest experience" },
  { title: "Café", icon: Coffee, description: "Quick service, loyalty & repeat customer flows" },
  { title: "QSR", icon: Pizza, description: "High-volume counters, KDS & rapid billing" },
  { title: "Bar & Brewery", icon: Store, description: "Tab management, inventory & pour tracking" },
];

export const SOLUTION_CARDS = [
  {
    id: "ordering",
    title: "Online & In-Store Ordering",
    description: "Unified orders from dine-in, takeaway, delivery apps, and QR — routed instantly to kitchen.",
    bg: "bg-sky-soft",
    accent: "bg-gradient-to-br from-sky-400/20 to-blue-500/10",
  },
  {
    id: "kitchen",
    title: "Kitchen Display System",
    description: "Color-coded tickets, prep timers, and station routing. Serve faster with zero chaos.",
    bg: "bg-mint",
    accent: "bg-gradient-to-br from-emerald-400/20 to-teal-500/10",
  },
];

export const WORKFLOW_STEPS = [
  { step: "01", title: "Customer Order", icon: Smartphone, desc: "Dine-in, QR, or delivery" },
  { step: "02", title: "Kitchen Prep", icon: ChefHat, desc: "Auto-routed to KDS" },
  { step: "03", title: "Billing", icon: CreditCard, desc: "Split pay & GST ready" },
  { step: "04", title: "Inventory", icon: Package, desc: "Stock auto-deducted" },
  { step: "05", title: "Analytics", icon: BarChart3, desc: "Live insights & AI" },
  { step: "06", title: "Delivery", icon: Truck, desc: "Fleet & aggregator sync" },
];

export const SPECIALIZED_SOLUTIONS = [
  { title: "Food Court", description: "Multi-vendor billing, shared tables & centralized reporting.", icon: Building2, gradient: "bg-gradient-to-br from-amber-500 to-orange-500" },
  { title: "Self Service", description: "Kiosk ordering, QR menus & contactless payments.", icon: ScanLine, gradient: "bg-gradient-to-br from-cyan-500 to-blue-500" },
  { title: "Bar & Lounge", description: "Tab running, pour tracking & happy-hour automation.", icon: Wine, gradient: "bg-gradient-to-br from-violet-500 to-purple-500" },
];

export const HARDWARE_ITEMS = [
  { title: "POS Terminal", icon: Monitor, desc: "Touch-screen billing stations", gradient: "bg-gradient-to-br from-blue-500 to-indigo-600" },
  { title: "Kitchen Display", icon: Tablet, desc: "Wall-mounted order screens", gradient: "bg-gradient-to-br from-orange-500 to-red-500" },
  { title: "Receipt Printer", icon: Printer, desc: "Thermal & kitchen printers", gradient: "bg-gradient-to-br from-violet-500 to-purple-600" },
  { title: "Barcode Scanner", icon: ScanLine, desc: "Inventory & quick lookup", gradient: "bg-gradient-to-br from-emerald-500 to-teal-600" },
];

export const RESOURCES = [
  {
    tag: "Operations",
    title: "How AI POS Cuts Food Waste by 25%",
    excerpt: "Learn how predictive inventory saves thousands monthly.",
    image: "/resources/resource-operations.jpg",
    imageAlt: "Modern restaurant kitchen with POS and digital inventory management",
  },
  {
    tag: "Growth",
    title: "5 Ways to Boost Table Turnover",
    excerpt: "QR ordering and smart table management strategies.",
    image: "/resources/resource-growth.jpg",
    imageAlt: "Upscale busy restaurant dining room with guests at tables",
  },
  {
    tag: "Technology",
    title: "Choosing the Right RMS in 2026",
    excerpt: "A complete guide for restaurant owners in India.",
    image: "/resources/resource-technology.jpg",
    imageAlt: "Tablet displaying restaurant management system dashboard",
  },
];

export const FEATURED_TESTIMONIAL = {
  name: "Rajesh Kumar",
  role: "Owner, Spice Garden",
  location: "Mumbai · 3 Outlets",
  text: "RestoPOS didn't just replace our old system — it transformed how we run every outlet. Revenue is up 35%, kitchen wait times dropped 20 minutes during rush hour, and I finally have real-time visibility across all locations.",
  avatar: "RK",
  stat: { label: "Revenue Growth", value: "+35%" },
};

export const TRUSTED_LOGOS = [
  "Zomato", "Swiggy", "Uber Eats", "Razorpay", "Paytm",
  "Domino's", "Starbucks", "McDonald's", "KFC", "Subway",
  "Pizza Hut", "Burger King", "Dunzo", "PhonePe", "GPay",
];

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  span?: "sm" | "md" | "lg";
  gradient: string;
}

export interface FeatureShowcase {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  icon: LucideIcon;
  gradient: string;
  bgTint: "peach" | "mint" | "sky" | "white";
  align: "left" | "right";
}

export const FEATURE_SHOWCASE: FeatureShowcase[] = [
  {
    id: "billing",
    title: "Lightning-Fast Smart Billing",
    description:
      "Process orders in seconds with split bills, discounts, GST automation, and multi-payment modes. Built for high-volume rush hours.",
    bullets: [
      "One-tap checkout & split bills",
      "Auto GST & tax calculations",
      "UPI, card & cash payments",
      "Digital receipts via WhatsApp",
    ],
    icon: CreditCard,
    gradient: "bg-gradient-to-br from-coral-500 to-rose-500",
    bgTint: "peach",
    align: "left",
  },
  {
    id: "inventory",
    title: "Real-Time Inventory Control",
    description:
      "Track stock across outlets, get low-stock alerts, and automate reordering. Reduce wastage and never run out of bestsellers.",
    bullets: [
      "Live stock across all outlets",
      "Low-stock & expiry alerts",
      "Recipe-level ingredient tracking",
      "Auto purchase order generation",
    ],
    icon: Package,
    gradient: "bg-gradient-to-br from-emerald-500 to-teal-500",
    bgTint: "mint",
    align: "right",
  },
  {
    id: "kds",
    title: "Kitchen Display System",
    description:
      "Stream orders to kitchen screens with color-coded priority, prep timers, and station routing. Eliminate chaos during peak hours.",
    bullets: [
      "Color-coded order tickets",
      "Station-wise routing",
      "Prep time tracking",
      "Bump bar integration",
    ],
    icon: ChefHat,
    gradient: "bg-gradient-to-br from-orange-500 to-red-500",
    bgTint: "sky",
    align: "left",
  },
  {
    id: "tables",
    title: "Visual Table Management",
    description:
      "Interactive floor plans, reservations, waitlists, and table-side ordering. Maximize seating efficiency effortlessly.",
    bullets: [
      "Drag-and-drop floor plans",
      "Online reservations",
      "Waitlist management",
      "Table merge & transfer",
    ],
    icon: LayoutGrid,
    gradient: "bg-gradient-to-br from-violet-500 to-purple-500",
    bgTint: "peach",
    align: "right",
  },
  {
    id: "qr",
    title: "Contactless QR Ordering",
    description:
      "Digital menus with instant order-to-kitchen flow. Increase table turnover and reduce staff workload.",
    bullets: [
      "Branded digital menus",
      "Guest self-ordering",
      "Instant kitchen routing",
      "40% faster table turnover",
    ],
    icon: QrCode,
    gradient: "bg-gradient-to-br from-cyan-500 to-blue-500",
    bgTint: "mint",
    align: "left",
  },
  {
    id: "analytics",
    title: "AI-Powered Analytics",
    description:
      "Predict demand, optimize pricing, and uncover trends. Make data-driven decisions that boost revenue.",
    bullets: [
      "Revenue & P&L dashboards",
      "Demand forecasting",
      "Menu performance insights",
      "Peak hour optimization",
    ],
    icon: BarChart3,
    gradient: "bg-gradient-to-br from-indigo-500 to-blue-500",
    bgTint: "sky",
    align: "right",
  },
];

export const BENTO_FEATURES: Feature[] = [
  { id: "billing", title: "Smart Billing", description: "Lightning-fast checkout with split bills, discounts & tax automation.", icon: CreditCard, span: "lg", gradient: "bg-gradient-to-br from-coral-500 to-pink-400" },
  { id: "inventory", title: "Inventory", description: "Real-time stock tracking with low-stock alerts & auto reorder.", icon: Package, span: "sm", gradient: "bg-gradient-to-br from-orange-500 to-coral-500" },
  { id: "kds", title: "Kitchen Display", description: "Stream orders to kitchen screens with priority routing.", icon: ChefHat, span: "md", gradient: "bg-gradient-to-br from-rose-500 to-red-500" },
  { id: "tables", title: "Table Management", description: "Visual floor plans, reservations & waitlist management.", icon: LayoutGrid, span: "sm", gradient: "bg-gradient-to-br from-violet-500 to-purple-500" },
  { id: "qr", title: "QR Ordering", description: "Contactless menus with instant order-to-kitchen flow.", icon: QrCode, span: "md", gradient: "bg-gradient-to-br from-emerald-500 to-teal-500" },
  { id: "waiter", title: "Waiter App", description: "Mobile POS for staff with table-side ordering & payments.", icon: Smartphone, span: "sm", gradient: "bg-gradient-to-br from-blue-500 to-cyan-500" },
  { id: "analytics", title: "Analytics", description: "AI-powered insights on sales, trends & peak hours.", icon: BarChart3, span: "lg", gradient: "bg-gradient-to-br from-indigo-500 to-blue-500" },
  { id: "crm", title: "CRM", description: "Customer profiles, loyalty programs & personalized offers.", icon: Users, span: "sm", gradient: "bg-gradient-to-br from-pink-500 to-rose-500" },
  { id: "reports", title: "Reports", description: "Detailed P&L, GST reports & exportable dashboards.", icon: FileText, span: "sm", gradient: "bg-gradient-to-br from-amber-500 to-orange-500" },
  { id: "cloud", title: "Cloud Sync", description: "Real-time sync across all devices & outlets.", icon: Cloud, span: "sm", gradient: "bg-gradient-to-br from-sky-500 to-blue-500" },
  { id: "multi", title: "Multi Outlet", description: "Centralized control for franchise & chain restaurants.", icon: Building2, span: "md", gradient: "bg-gradient-to-br from-fuchsia-500 to-pink-500" },
  { id: "employee", title: "Employee Mgmt", description: "Shift scheduling, attendance & performance tracking.", icon: UtensilsCrossed, span: "sm", gradient: "bg-gradient-to-br from-lime-500 to-green-500" },
];

export const SHOWCASE_TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    title: "Command Center for Your Restaurant",
    description: "Get a bird's-eye view of revenue, orders, and operations in real-time. AI-powered insights help you make smarter decisions faster.",
    stats: [{ label: "Today's Revenue", value: "₹2,45,680" }, { label: "Active Orders", value: "47" }, { label: "Tables Occupied", value: "18/24" }],
  },
  {
    id: "orders",
    label: "Orders",
    title: "Unified Order Management",
    description: "Manage dine-in, takeaway, delivery & online orders from one screen. Auto-routing to kitchen with zero delays.",
    stats: [{ label: "Orders/Hour", value: "156" }, { label: "Avg. Prep Time", value: "12 min" }, { label: "Completion Rate", value: "98.5%" }],
  },
  {
    id: "kitchen",
    label: "Kitchen",
    title: "Kitchen Display System",
    description: "Color-coded order tickets, prep timers, and station routing. Reduce kitchen chaos and speed up service.",
    stats: [{ label: "Active Tickets", value: "23" }, { label: "Avg. Wait", value: "8 min" }, { label: "Efficiency", value: "94%" }],
  },
  {
    id: "analytics",
    label: "Analytics",
    title: "AI-Powered Business Intelligence",
    description: "Predict demand, optimize menu pricing, and identify trends before your competition does.",
    stats: [{ label: "Growth", value: "+24%" }, { label: "Top Item", value: "Biryani" }, { label: "Peak Hour", value: "8 PM" }],
  },
];

export const ANALYTICS_STATS = [
  { label: "Monthly Revenue", value: 8450000, prefix: "₹", suffix: "" },
  { label: "Orders Processed", value: 12450, prefix: "", suffix: "+" },
  { label: "Customer Retention", value: 87, prefix: "", suffix: "%" },
  { label: "Avg. Order Value", value: 680, prefix: "₹", suffix: "" },
];

export const OPERATIONS = [
  { title: "Captain App", description: "Table management & guest experience", icon: Smartphone, color: "bg-gradient-to-br from-blue-500 to-indigo-600" },
  { title: "Kitchen App", description: "Order routing & prep tracking", icon: ChefHat, color: "bg-gradient-to-br from-orange-500 to-red-500" },
  { title: "Inventory", description: "Stock control & wastage tracking", icon: Package, color: "bg-gradient-to-br from-emerald-500 to-teal-600" },
  { title: "Billing", description: "Fast checkout & payment splits", icon: CreditCard, color: "bg-gradient-to-br from-violet-500 to-purple-600" },
  { title: "Online Orders", description: "Aggregator & direct order sync", icon: Truck, color: "bg-gradient-to-br from-cyan-500 to-blue-600" },
  { title: "QR Menu", description: "Digital menus & self-ordering", icon: QrCode, color: "bg-gradient-to-br from-pink-500 to-rose-600" },
  { title: "Delivery Mgmt", description: "Fleet tracking & zone routing", icon: Truck, color: "bg-gradient-to-br from-amber-500 to-orange-600" },
];

export const INTEGRATIONS = [
  { name: "Zomato", category: "Delivery" },
  { name: "Swiggy", category: "Delivery" },
  { name: "Uber Eats", category: "Delivery" },
  { name: "FoodPanda", category: "Delivery" },
  { name: "Razorpay", category: "Payments" },
  { name: "UPI", category: "Payments" },
  { name: "WhatsApp", category: "Communication" },
  { name: "Google Reviews", category: "Reviews" },
  { name: "Paytm", category: "Payments" },
  { name: "PhonePe", category: "Payments" },
  { name: "Dunzo", category: "Delivery" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Owner, Spice Garden",
    location: "Mumbai",
    rating: 5,
    text: "RestoPOS transformed our operations. Revenue up 35% in 3 months. The kitchen display alone saved us 20 minutes per rush hour.",
    avatar: "RK",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "CEO, Urban Bites Chain",
    location: "Delhi",
    rating: 5,
    text: "Managing 8 outlets was chaos before RestoPOS. Now everything syncs in real-time. Best investment we've made.",
    avatar: "PS",
  },
  {
    id: 3,
    name: "Arun Menon",
    role: "Head Chef, Coastal Kitchen",
    location: "Bangalore",
    rating: 5,
    text: "The KDS system is a game-changer. Orders flow seamlessly, mistakes dropped by 90%. My kitchen team loves it.",
    avatar: "AM",
  },
  {
    id: 4,
    name: "Sneha Patel",
    role: "Manager, Café Mocha",
    location: "Ahmedabad",
    rating: 5,
    text: "QR ordering increased our table turnover by 40%. Customers love the experience, staff loves the simplicity.",
    avatar: "SP",
  },
  {
    id: 5,
    name: "Vikram Singh",
    role: "Franchise Owner, Tandoor Express",
    location: "Pune",
    rating: 5,
    text: "Analytics helped us optimize menu pricing and reduce food waste by 25%. ROI was visible within the first month.",
    avatar: "VS",
  },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    accentColor: "border-t-coral-500",
    monthlyPrice: 2999,
    yearlyPrice: 2499,
    description: "Perfect for single outlet cafes & small restaurants",
    features: [
      "1 Outlet",
      "Up to 5 Users",
      "Basic POS & Billing",
      "QR Menu",
      "Email Support",
      "Cloud Backup",
    ],
    popular: false,
  },
  {
    name: "Professional",
    accentColor: "border-t-amber-400",
    monthlyPrice: 5999,
    yearlyPrice: 4999,
    description: "For growing restaurants with multiple staff",
    features: [
      "3 Outlets",
      "Up to 20 Users",
      "Full POS Suite",
      "Kitchen Display",
      "Analytics Dashboard",
      "Inventory Management",
      "Priority Support",
      "API Access",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    accentColor: "border-t-pink-400",
    monthlyPrice: 12999,
    yearlyPrice: 10999,
    description: "For chains, franchises & large operations",
    features: [
      "Unlimited Outlets",
      "Unlimited Users",
      "Everything in Pro",
      "AI Insights",
      "Custom Integrations",
      "Dedicated Account Manager",
      "SLA Guarantee",
      "On-site Training",
    ],
    popular: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: "How quickly can I set up RestoPOS?",
    answer: "Most restaurants are fully operational within 24 hours. Our onboarding team handles data migration, staff training, and hardware setup at no extra cost.",
  },
  {
    question: "Does it work offline during internet outages?",
    answer: "Yes. RestoPOS has robust offline mode. Orders, billing, and kitchen routing continue seamlessly. Data syncs automatically when connectivity returns.",
  },
  {
    question: "Can I integrate with Zomato, Swiggy & other platforms?",
    answer: "Absolutely. We offer native integrations with all major food delivery platforms, payment gateways, and accounting software.",
  },
  {
    question: "What hardware do I need?",
    answer: "RestoPOS works on any tablet, phone, or computer. We also support thermal printers, cash drawers, barcode scanners, and kitchen display screens.",
  },
  {
    question: "Is my data secure?",
    answer: "Enterprise-grade encryption, daily backups, and SOC 2 compliant infrastructure. Your data is stored in India with 99.9% uptime SLA.",
  },
  {
    question: "Can I try before I buy?",
    answer: "Yes! Start with a 14-day free trial with full access to all features. No credit card required.",
  },
];

export const FOOTER_LINKS = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Integrations", href: "#integrations" },
    { label: "Demo", href: "#demo" },
    { label: "API Docs", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
    { label: "Partners", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "Contact", href: "#contact" },
    { label: "Status", href: "#" },
    { label: "Training", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Security", href: "#" },
  ],
};
