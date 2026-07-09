// ─────────────────────────────────────────────
//  AtlasOS — Comprehensive mock data
// ─────────────────────────────────────────────

// Revenue & financial time-series (12 months)
export const revenueData = [
  { month: "Aug", revenue: 312000, expenses: 198000, profit: 114000 },
  { month: "Sep", revenue: 341000, expenses: 210000, profit: 131000 },
  { month: "Oct", revenue: 328000, expenses: 205000, profit: 123000 },
  { month: "Nov", revenue: 389000, expenses: 228000, profit: 161000 },
  { month: "Dec", revenue: 452000, expenses: 246000, profit: 206000 },
  { month: "Jan", revenue: 398000, expenses: 231000, profit: 167000 },
  { month: "Feb", revenue: 421000, expenses: 238000, profit: 183000 },
  { month: "Mar", revenue: 467000, expenses: 252000, profit: 215000 },
  { month: "Apr", revenue: 489000, expenses: 261000, profit: 228000 },
  { month: "May", revenue: 512000, expenses: 274000, profit: 238000 },
  { month: "Jun", revenue: 548000, expenses: 284000, profit: 264000 },
  { month: "Jul", revenue: 591000, expenses: 298000, profit: 293000 },
];

// Weekly sparkline for metric cards
export const weeklyRevenue = [28, 35, 31, 42, 38, 47, 52];
export const weeklyOrders = [142, 168, 159, 183, 177, 196, 212];
export const weeklyCustomers = [8, 12, 9, 14, 11, 16, 13];

// Dashboard KPIs
export const dashboardMetrics = {
  revenue: { value: 591000, change: 7.8, label: "Total Revenue", period: "vs last month" },
  mrr: { value: 48200, change: 12.4, label: "Monthly Recurring", period: "vs last month" },
  orders: { value: 2847, change: 5.2, label: "Active Orders", period: "vs last month" },
  customers: { value: 14203, change: 3.1, label: "Total Customers", period: "vs last month" },
  inventory: { value: 94, change: -1.2, label: "Inventory Health", period: "% in stock" },
  satisfaction: { value: 97, change: 0.8, label: "Customer Satisfaction", period: "CSAT score" },
  employees: { value: 143, change: 6, label: "Team Members", period: "4 new this week" },
  cashFlow: { value: 293000, change: 10.9, label: "Net Cash Flow", period: "this month" },
};

// CRM Pipeline
export type DealStatus = "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost";

export interface Deal {
  id: string;
  title: string;
  company: string;
  contact: string;
  avatar: string;
  value: number;
  stage: DealStatus;
  probability: number;
  closeDate: string;
  owner: string;
  tags: string[];
  updatedAt: string;
}

export const crmDeals: Deal[] = [
  {
    id: "d1", title: "Enterprise Platform License", company: "Northgate Capital", contact: "Sarah Chen",
    avatar: "SC", value: 125000, stage: "negotiation", probability: 75, closeDate: "2024-08-15",
    owner: "Alex Rivera", tags: ["enterprise", "priority"], updatedAt: "2h ago"
  },
  {
    id: "d2", title: "Annual SaaS Subscription", company: "Meridian Health", contact: "James Okafor",
    avatar: "JO", value: 84000, stage: "proposal", probability: 55, closeDate: "2024-08-30",
    owner: "Priya Sharma", tags: ["saas", "health"], updatedAt: "4h ago"
  },
  {
    id: "d3", title: "Integration Services Bundle", company: "TechFlow Systems", contact: "Maria Santos",
    avatar: "MS", value: 62000, stage: "qualified", probability: 40, closeDate: "2024-09-10",
    owner: "Alex Rivera", tags: ["services"], updatedAt: "1d ago"
  },
  {
    id: "d4", title: "Security Compliance Package", company: "Axiom Finance", contact: "David Park",
    avatar: "DP", value: 48000, stage: "lead", probability: 20, closeDate: "2024-09-25",
    owner: "Lena Torres", tags: ["security", "finance"], updatedAt: "2d ago"
  },
  {
    id: "d5", title: "Data Analytics Suite", company: "Clearview Retail", contact: "Rachel Hughes",
    avatar: "RH", value: 97000, stage: "proposal", probability: 60, closeDate: "2024-08-22",
    owner: "Priya Sharma", tags: ["analytics", "retail"], updatedAt: "5h ago"
  },
  {
    id: "d6", title: "Cloud Migration Project", company: "Summit Logistics", contact: "Tom Bradley",
    avatar: "TB", value: 215000, stage: "negotiation", probability: 80, closeDate: "2024-08-10",
    owner: "Alex Rivera", tags: ["cloud", "enterprise", "priority"], updatedAt: "1h ago"
  },
  {
    id: "d7", title: "API Platform Access", company: "DevCo Studio", contact: "Nina Patel",
    avatar: "NP", value: 18000, stage: "won", probability: 100, closeDate: "2024-07-28",
    owner: "Lena Torres", tags: ["api", "small-biz"], updatedAt: "3d ago"
  },
  {
    id: "d8", title: "HR Module Expansion", company: "Prestige Group", contact: "Carlos Mendez",
    avatar: "CM", value: 76000, stage: "qualified", probability: 45, closeDate: "2024-09-15",
    owner: "Priya Sharma", tags: ["hr", "expansion"], updatedAt: "6h ago"
  },
];

// Inventory Products
export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  threshold: number;
  price: number;
  cost: number;
  supplier: string;
  status: "healthy" | "low" | "critical" | "overstocked";
  lastUpdated: string;
  soldThisMonth: number;
}

export const inventoryProducts: Product[] = [
  { id: "p1", name: "Atlas Pro Workstation", sku: "WS-PRO-001", category: "Hardware", stock: 145, threshold: 20, price: 3499, cost: 2100, supplier: "TechDirect Inc.", status: "healthy", lastUpdated: "2h ago", soldThisMonth: 38 },
  { id: "p2", name: "NovaMesh WiFi 6 Router", sku: "NET-WF6-002", category: "Networking", stock: 12, threshold: 25, price: 299, cost: 140, supplier: "ConnectPro", status: "low", lastUpdated: "5h ago", soldThisMonth: 84 },
  { id: "p3", name: "SecureKey HSM Module", sku: "SEC-HSM-003", category: "Security", stock: 3, threshold: 10, price: 1299, cost: 680, supplier: "SafeHarbor Tech", status: "critical", lastUpdated: "1d ago", soldThisMonth: 7 },
  { id: "p4", name: "UltraDisplay 4K Monitor", sku: "DSP-4K-004", category: "Display", stock: 89, threshold: 15, price: 899, cost: 420, supplier: "ViewTech Corp", status: "healthy", lastUpdated: "3h ago", soldThisMonth: 52 },
  { id: "p5", name: "CloudSync Storage Array", sku: "STG-SAN-005", category: "Storage", stock: 34, threshold: 10, price: 4999, cost: 2800, supplier: "DataVault Systems", status: "healthy", lastUpdated: "1h ago", soldThisMonth: 15 },
  { id: "p6", name: "ErgoSeries Keyboard Pro", sku: "KB-ERG-006", category: "Peripherals", stock: 7, threshold: 30, price: 189, cost: 72, supplier: "InputMasters", status: "critical", lastUpdated: "2d ago", soldThisMonth: 128 },
  { id: "p7", name: "ThunderDock USB-C Hub", sku: "DOC-USB-007", category: "Peripherals", stock: 312, threshold: 50, price: 129, cost: 48, supplier: "InputMasters", status: "overstocked", lastUpdated: "4h ago", soldThisMonth: 31 },
  { id: "p8", name: "Atlas Rack Server R2", sku: "SRV-RK2-008", category: "Hardware", stock: 22, threshold: 8, price: 8999, cost: 5200, supplier: "TechDirect Inc.", status: "healthy", lastUpdated: "6h ago", soldThisMonth: 9 },
  { id: "p9", name: "PoE Managed Switch 48P", sku: "NET-SW48-009", category: "Networking", stock: 18, threshold: 12, price: 799, cost: 380, supplier: "ConnectPro", status: "healthy", lastUpdated: "1d ago", soldThisMonth: 22 },
  { id: "p10", name: "Wireless Security Camera", sku: "SEC-CAM-010", category: "Security", stock: 67, threshold: 20, price: 249, cost: 98, supplier: "SafeHarbor Tech", status: "healthy", lastUpdated: "8h ago", soldThisMonth: 44 },
];

// Orders
export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  avatar: string;
  items: number;
  total: number;
  status: OrderStatus;
  date: string;
  deliveryDate: string;
  paymentMethod: string;
  region: string;
}

export const recentOrders: Order[] = [
  { id: "o1", orderNumber: "ORD-2024-8821", customer: "Northgate Capital", avatar: "NC", items: 3, total: 12480, status: "processing", date: "Jul 8, 2024", deliveryDate: "Jul 12, 2024", paymentMethod: "Wire Transfer", region: "North America" },
  { id: "o2", orderNumber: "ORD-2024-8820", customer: "Meridian Health", avatar: "MH", items: 7, total: 8950, status: "shipped", date: "Jul 7, 2024", deliveryDate: "Jul 10, 2024", paymentMethod: "Credit Card", region: "North America" },
  { id: "o3", orderNumber: "ORD-2024-8819", customer: "TechFlow Systems", avatar: "TS", items: 2, total: 6200, status: "delivered", date: "Jul 6, 2024", deliveryDate: "Jul 8, 2024", paymentMethod: "ACH Transfer", region: "Europe" },
  { id: "o4", orderNumber: "ORD-2024-8818", customer: "Axiom Finance", avatar: "AF", items: 5, total: 24100, status: "pending", date: "Jul 8, 2024", deliveryDate: "Jul 15, 2024", paymentMethod: "Wire Transfer", region: "North America" },
  { id: "o5", orderNumber: "ORD-2024-8817", customer: "Clearview Retail", avatar: "CR", items: 12, total: 3840, status: "delivered", date: "Jul 5, 2024", deliveryDate: "Jul 7, 2024", paymentMethod: "Credit Card", region: "North America" },
  { id: "o6", orderNumber: "ORD-2024-8816", customer: "Summit Logistics", avatar: "SL", items: 1, total: 8999, status: "processing", date: "Jul 7, 2024", deliveryDate: "Jul 14, 2024", paymentMethod: "Wire Transfer", region: "Asia Pacific" },
  { id: "o7", orderNumber: "ORD-2024-8815", customer: "DevCo Studio", avatar: "DS", items: 4, total: 1840, status: "cancelled", date: "Jul 4, 2024", deliveryDate: "—", paymentMethod: "Credit Card", region: "Europe" },
  { id: "o8", orderNumber: "ORD-2024-8814", customer: "Prestige Group", avatar: "PG", items: 6, total: 15200, status: "shipped", date: "Jul 6, 2024", deliveryDate: "Jul 11, 2024", paymentMethod: "ACH Transfer", region: "North America" },
];

// Customers
export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  avatar: string;
  segment: "enterprise" | "mid-market" | "smb";
  ltv: number;
  orders: number;
  lastOrder: string;
  status: "active" | "at-risk" | "churned";
  csat: number;
  region: string;
}

export const customers: Customer[] = [
  { id: "c1", name: "Sarah Chen", company: "Northgate Capital", email: "s.chen@northgate.com", avatar: "SC", segment: "enterprise", ltv: 284000, orders: 47, lastOrder: "Jul 8, 2024", status: "active", csat: 98, region: "North America" },
  { id: "c2", name: "James Okafor", company: "Meridian Health", email: "j.okafor@meridian.io", avatar: "JO", segment: "enterprise", ltv: 198000, orders: 32, lastOrder: "Jul 7, 2024", status: "active", csat: 95, region: "North America" },
  { id: "c3", name: "Maria Santos", company: "TechFlow Systems", email: "m.santos@techflow.com", avatar: "MS", segment: "mid-market", ltv: 87000, orders: 24, lastOrder: "Jul 6, 2024", status: "active", csat: 97, region: "Europe" },
  { id: "c4", name: "David Park", company: "Axiom Finance", email: "d.park@axiomfin.com", avatar: "DP", segment: "enterprise", ltv: 342000, orders: 58, lastOrder: "Jul 8, 2024", status: "active", csat: 99, region: "North America" },
  { id: "c5", name: "Rachel Hughes", company: "Clearview Retail", email: "r.hughes@clearview.co", avatar: "RH", segment: "mid-market", ltv: 64000, orders: 19, lastOrder: "Jul 5, 2024", status: "at-risk", csat: 82, region: "North America" },
  { id: "c6", name: "Tom Bradley", company: "Summit Logistics", email: "t.bradley@summit.net", avatar: "TB", segment: "enterprise", ltv: 521000, orders: 84, lastOrder: "Jul 7, 2024", status: "active", csat: 96, region: "Asia Pacific" },
  { id: "c7", name: "Nina Patel", company: "DevCo Studio", email: "n.patel@devco.io", avatar: "NP", segment: "smb", ltv: 28000, orders: 12, lastOrder: "Jul 4, 2024", status: "churned", csat: 71, region: "Europe" },
  { id: "c8", name: "Carlos Mendez", company: "Prestige Group", email: "c.mendez@prestige.com", avatar: "CM", segment: "enterprise", ltv: 398000, orders: 62, lastOrder: "Jul 6, 2024", status: "active", csat: 98, region: "North America" },
];

// Finance - Invoices
export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string;
  avatar: string;
  amount: number;
  status: "paid" | "pending" | "overdue" | "draft";
  issueDate: string;
  dueDate: string;
  items: number;
}

export const invoices: Invoice[] = [
  { id: "inv1", invoiceNumber: "INV-2024-0892", client: "Northgate Capital", avatar: "NC", amount: 125000, status: "paid", issueDate: "Jul 1, 2024", dueDate: "Jul 31, 2024", items: 4 },
  { id: "inv2", invoiceNumber: "INV-2024-0891", client: "Axiom Finance", avatar: "AF", amount: 48000, status: "pending", issueDate: "Jul 1, 2024", dueDate: "Jul 25, 2024", items: 2 },
  { id: "inv3", invoiceNumber: "INV-2024-0890", client: "Summit Logistics", avatar: "SL", amount: 215000, status: "pending", issueDate: "Jun 28, 2024", dueDate: "Jul 28, 2024", items: 6 },
  { id: "inv4", invoiceNumber: "INV-2024-0889", client: "Meridian Health", avatar: "MH", amount: 84000, status: "overdue", issueDate: "Jun 15, 2024", dueDate: "Jul 15, 2024", items: 3 },
  { id: "inv5", invoiceNumber: "INV-2024-0888", client: "Prestige Group", avatar: "PG", amount: 76000, status: "paid", issueDate: "Jun 1, 2024", dueDate: "Jul 1, 2024", items: 5 },
  { id: "inv6", invoiceNumber: "INV-2024-0887", client: "Clearview Retail", avatar: "CR", amount: 32000, status: "draft", issueDate: "Jul 8, 2024", dueDate: "Aug 8, 2024", items: 2 },
];

// Employees
export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  email: string;
  status: "online" | "away" | "offline";
  productivity: number;
  attendance: number;
  joinDate: string;
  location: string;
}

export const employees: Employee[] = [
  { id: "e1", name: "Alex Rivera", role: "Senior AE", department: "Sales", avatar: "AR", email: "alex@atlasos.io", status: "online", productivity: 94, attendance: 98, joinDate: "Mar 2022", location: "San Francisco, CA" },
  { id: "e2", name: "Priya Sharma", role: "Account Executive", department: "Sales", avatar: "PS", email: "priya@atlasos.io", status: "online", productivity: 88, attendance: 97, joinDate: "Jun 2022", location: "New York, NY" },
  { id: "e3", name: "Lena Torres", role: "Sales Development Rep", department: "Sales", avatar: "LT", email: "lena@atlasos.io", status: "away", productivity: 82, attendance: 95, joinDate: "Jan 2023", location: "Austin, TX" },
  { id: "e4", name: "Marcus Wright", role: "Lead Engineer", department: "Engineering", avatar: "MW", email: "marcus@atlasos.io", status: "online", productivity: 97, attendance: 99, joinDate: "Jan 2022", location: "Remote" },
  { id: "e5", name: "Sophie Laurent", role: "Product Designer", department: "Design", avatar: "SL", email: "sophie@atlasos.io", status: "online", productivity: 96, attendance: 100, joinDate: "Sep 2022", location: "Paris, France" },
  { id: "e6", name: "Jordan Kim", role: "Backend Engineer", department: "Engineering", avatar: "JK", email: "jordan@atlasos.io", status: "offline", productivity: 91, attendance: 94, joinDate: "Apr 2023", location: "Seoul, Korea" },
  { id: "e7", name: "Aisha Ndoye", role: "Data Analyst", department: "Analytics", avatar: "AN", email: "aisha@atlasos.io", status: "online", productivity: 93, attendance: 98, joinDate: "Feb 2023", location: "London, UK" },
  { id: "e8", name: "Ryan Callahan", role: "DevOps Engineer", department: "Engineering", avatar: "RC", email: "ryan@atlasos.io", status: "online", productivity: 95, attendance: 97, joinDate: "Nov 2022", location: "Chicago, IL" },
  { id: "e9", name: "Mei Zhang", role: "Customer Success", department: "Support", avatar: "MZ", email: "mei@atlasos.io", status: "away", productivity: 89, attendance: 96, joinDate: "May 2023", location: "Remote" },
  { id: "e10", name: "Felix Koch", role: "Security Engineer", department: "Engineering", avatar: "FK", email: "felix@atlasos.io", status: "online", productivity: 98, attendance: 99, joinDate: "Aug 2022", location: "Berlin, Germany" },
  { id: "e11", name: "Olivia Bennett", role: "Head of Marketing", department: "Marketing", avatar: "OB", email: "olivia@atlasos.io", status: "online", productivity: 92, attendance: 97, joinDate: "Feb 2022", location: "Los Angeles, CA" },
  { id: "e12", name: "Rahul Gupta", role: "Finance Manager", department: "Finance", avatar: "RG", email: "rahul@atlasos.io", status: "offline", productivity: 90, attendance: 95, joinDate: "Jul 2022", location: "Remote" },
];

// Projects
export type ProjectStatus = "on-track" | "at-risk" | "delayed" | "completed";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  dueDate: string;
  team: string[];
  priority: "high" | "medium" | "low";
  tasks: { total: number; completed: number };
  budget: number;
  spent: number;
}

export const projects: Project[] = [
  { id: "pr1", name: "Atlas AI Engine v2", description: "Next-gen AI inference engine with multi-modal capabilities", status: "on-track", progress: 72, dueDate: "Aug 30, 2024", team: ["MW", "JK", "FK", "RC"], priority: "high", tasks: { total: 48, completed: 35 }, budget: 280000, spent: 198000 },
  { id: "pr2", name: "Enterprise Dashboard Revamp", description: "Complete redesign of the analytics and reporting suite", status: "on-track", progress: 88, dueDate: "Jul 25, 2024", team: ["SL", "MW", "AN"], priority: "high", tasks: { total: 32, completed: 28 }, budget: 95000, spent: 84000 },
  { id: "pr3", name: "Mobile App Launch", description: "Native iOS & Android app for field operations", status: "at-risk", progress: 54, dueDate: "Sep 15, 2024", team: ["JK", "SL", "LT"], priority: "high", tasks: { total: 67, completed: 36 }, budget: 340000, spent: 198000 },
  { id: "pr4", name: "API Marketplace Integration", description: "Third-party integrations hub with Stripe, Salesforce, Slack", status: "on-track", progress: 91, dueDate: "Jul 20, 2024", team: ["RC", "FK", "MW"], priority: "medium", tasks: { total: 24, completed: 22 }, budget: 120000, spent: 108000 },
  { id: "pr5", name: "GDPR Compliance Audit", description: "Full security and data privacy compliance review", status: "completed", progress: 100, dueDate: "Jul 1, 2024", team: ["FK", "RG"], priority: "high", tasks: { total: 18, completed: 18 }, budget: 45000, spent: 43000 },
  { id: "pr6", name: "Customer Onboarding Portal", description: "Self-serve onboarding flow with guided setup wizard", status: "delayed", progress: 38, dueDate: "Aug 10, 2024", team: ["SL", "MZ", "OB"], priority: "medium", tasks: { total: 41, completed: 16 }, budget: 160000, spent: 72000 },
];

// Activity Feed
export interface ActivityItem {
  id: string;
  type: "order" | "deal" | "alert" | "employee" | "system" | "customer" | "finance";
  title: string;
  description: string;
  time: string;
  user?: string;
  avatar?: string;
  meta?: string;
}

export const activityFeed: ActivityItem[] = [
  { id: "a1", type: "deal", title: "Deal closed", description: "Cloud Migration Project with Summit Logistics advanced to Negotiation", time: "1m ago", user: "Alex Rivera", avatar: "AR", meta: "$215,000" },
  { id: "a2", type: "order", title: "New order received", description: "ORD-2024-8821 from Northgate Capital — 3 items", time: "8m ago", avatar: "NC", meta: "$12,480" },
  { id: "a3", type: "alert", title: "Low stock alert", description: "ErgoSeries Keyboard Pro is below reorder threshold (7 remaining)", time: "22m ago", meta: "SKU: KB-ERG-006" },
  { id: "a4", type: "finance", title: "Invoice overdue", description: "INV-2024-0889 from Meridian Health is 7 days overdue", time: "1h ago", meta: "$84,000" },
  { id: "a5", type: "customer", title: "CSAT score drop", description: "Clearview Retail satisfaction dropped to 82 — follow up recommended", time: "2h ago", avatar: "CR" },
  { id: "a6", type: "employee", title: "New team member", description: "Rahul Gupta joined the Finance department", time: "3h ago", avatar: "RG" },
  { id: "a7", type: "system", title: "System update deployed", description: "AtlasOS v2.4.1 successfully deployed to production", time: "5h ago" },
  { id: "a8", type: "deal", title: "Proposal sent", description: "Data Analytics Suite proposal sent to Clearview Retail", time: "6h ago", user: "Priya Sharma", avatar: "PS", meta: "$97,000" },
  { id: "a9", type: "order", title: "Order delivered", description: "ORD-2024-8819 confirmed delivered to TechFlow Systems", time: "8h ago", avatar: "TS" },
  { id: "a10", type: "alert", title: "Critical stock", description: "SecureKey HSM Module down to 3 units — immediate reorder advised", time: "1d ago", meta: "SKU: SEC-HSM-003" },
];

// Analytics
export const analyticsRegionData = [
  { region: "North America", revenue: 298000, customers: 6420, growth: 8.2 },
  { region: "Europe", revenue: 164000, customers: 4180, growth: 12.4 },
  { region: "Asia Pacific", revenue: 89000, customers: 2840, growth: 21.6 },
  { region: "Latin America", revenue: 28000, customers: 620, growth: 5.1 },
  { region: "Middle East", revenue: 12000, customers: 143, growth: 34.2 },
];

export const analyticsFunnelData = [
  { stage: "Visitors", value: 48200 },
  { stage: "Sign-ups", value: 9640 },
  { stage: "Activated", value: 4280 },
  { stage: "Paying", value: 1820 },
  { stage: "Enterprise", value: 214 },
];

export const analyticsTrafficSources = [
  { source: "Organic Search", sessions: 18400, color: "#5B8CFF" },
  { source: "Direct", sessions: 12200, color: "#22C55E" },
  { source: "Paid Ads", sessions: 9800, color: "#F59E0B" },
  { source: "Referral", sessions: 6400, color: "#A78BFA" },
  { source: "Social", sessions: 1400, color: "#EC4899" },
];

// AI Responses (mock)
export const aiResponses: Record<string, string> = {
  week: "This week, AtlasOS processed **2,847 orders** totaling **$591K in revenue** — up 7.8% from last week. Top performers: Summit Logistics (3 deals), Northgate Capital (new $125K contract). ⚠️ Two inventory alerts require attention: ErgoSeries Keyboard Pro and SecureKey HSM Module are critically low.",
  sales: "Revenue has grown **+23% over the past 3 months**. The Cloud Migration project with Summit Logistics ($215K) is your highest-value active deal with 80% close probability. Clearview Retail is showing at-risk signals — their CSAT dropped to 82 and their last order was 5 days ago.",
  reorder: "Based on current sales velocity, I recommend reordering:\n\n1. **ErgoSeries Keyboard Pro** — 7 in stock, selling 128/month. Order 200 units from InputMasters\n2. **SecureKey HSM Module** — 3 in stock, critical level. Order 50 units from SafeHarbor Tech\n3. **NovaMesh WiFi Router** — 12 in stock, selling 84/month. Order 150 units",
  finance: "July cash flow is **+$293K net positive** (+10.9% MoM). Outstanding receivables: $347K across 3 invoices. Meridian Health invoice ($84K) is 7 days overdue — sending a follow-up is recommended. Your gross margin this month is **49.6%**, slightly above target.",
};

// Notifications
export interface Notification {
  id: string;
  type: "alert" | "info" | "success" | "warning";
  title: string;
  message: string;
  time: string;
  read: boolean;
  action?: string;
}

export const notifications: Notification[] = [
  { id: "n1", type: "alert", title: "Critical inventory", message: "SecureKey HSM Module: only 3 units remaining", time: "1h ago", read: false, action: "View Inventory" },
  { id: "n2", type: "warning", title: "Overdue invoice", message: "INV-2024-0889 from Meridian Health is 7 days overdue ($84,000)", time: "2h ago", read: false, action: "View Invoice" },
  { id: "n3", type: "success", title: "Deal won", message: "API Platform Access deal with DevCo Studio — $18,000", time: "3h ago", read: false },
  { id: "n4", type: "warning", title: "Low stock alert", message: "ErgoSeries Keyboard Pro below reorder threshold", time: "4h ago", read: true, action: "Reorder" },
  { id: "n5", type: "info", title: "New team member", message: "Rahul Gupta has joined the Finance department", time: "6h ago", read: true },
  { id: "n6", type: "success", title: "Order delivered", message: "ORD-2024-8819 confirmed delivered to TechFlow Systems", time: "8h ago", read: true },
  { id: "n7", type: "info", title: "System update", message: "AtlasOS v2.4.1 deployed successfully with zero downtime", time: "1d ago", read: true },
  { id: "n8", type: "warning", title: "At-risk customer", message: "Clearview Retail CSAT score dropped to 82", time: "2d ago", read: true, action: "View Customer" },
];
