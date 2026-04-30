export const PRODUCTS = Array.from({ length: 48 }).map((_, i) => ({
  id: `prod-${i + 1}`,
  name: [
    "Quantum Server Rack", "Neural Link Module", "Titan SSD 4TB", "Cyber-Sentinel Firewall",
    "Nexus Cloud License", "Vortex GPU Unit", "Core-X Processor", "Infinity Hub Pro",
    "Sentinel Security Suite", "Aura OS Enterprise", "Nebula Storage Array", "Prism Display 32\"",
    "Velocity Network Switch", "Sync-Master Controller", "Data-Sphere Backup", "Horizon Edge Gateway"
  ][i % 16] + ` v${Math.floor(i / 16) + 1}`,
  sku: `NX-${1000 + i}`,
  price: Math.floor(Math.random() * 2000) + 100,
  category: i % 3 === 0 ? "Hardware" : i % 3 === 1 ? "Software" : "Upgrade",
  stock: Math.floor(Math.random() * 100),
  status: Math.random() > 0.1 ? "In Stock" : "Low Stock",
  image: `https://api.dicebear.com/7.x/shapes/svg?seed=${i}&backgroundColor=0066FF`,
}));

export const CUSTOMERS = Array.from({ length: 89 }).map((_, i) => ({
  id: `cust-${i + 1}`,
  name: ["Alice Johnson", "Bob Smith", "Charlie Davis", "Diana Prince", "Ethan Hunt", "Fiona Glenanne", "George Miller", "Hannah Abbott"][i % 8] + ` ${i}`,
  email: `customer${i}@example.com`,
  spend: Math.floor(Math.random() * 50000) + 500,
  lastOrder: "2024-03-" + (Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0'),
  tier: i % 10 === 0 ? "Gold" : i % 5 === 0 ? "Silver" : "Bronze",
  avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${i}`,
}));

export const ORDERS = Array.from({ length: 156 }).map((_, i) => ({
  id: `ORD-${5000 + i}`,
  customer: CUSTOMERS[i % CUSTOMERS.length],
  date: "2024-03-" + (Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0'),
  items: Math.floor(Math.random() * 5) + 1,
  total: Math.floor(Math.random() * 5000) + 200,
  status: ["Pending", "Processing", "Shipped", "Delivered", "Refunded"][i % 5],
  paymentStatus: "Paid",
}));

export const HARDWARE = Array.from({ length: 34 }).map((_, i) => ({
  id: `HW-${8000 + i}`,
  serial: `SN-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
  product: PRODUCTS.filter(p => p.category === "Hardware")[i % 5],
  customer: CUSTOMERS[i % CUSTOMERS.length],
  regDate: "2024-02-" + (Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0'),
  warrantyStatus: i % 10 === 0 ? "Expired" : i % 7 === 0 ? "Expiring Soon" : "Active",
  firmware: `v2.${Math.floor(Math.random() * 9)}.${Math.floor(Math.random() * 20)}`,
}));

export const ANALYTICS = {
  mrr: 124500,
  growth: 12.5,
  revenueData: [
    { month: "Jan", hardware: 45000, software: 32000 },
    { month: "Feb", hardware: 52000, software: 35000 },
    { month: "Mar", hardware: 48000, software: 41000 },
    { month: "Apr", hardware: 61000, software: 44000 },
    { month: "May", hardware: 55000, software: 48000 },
    { month: "Jun", hardware: 67000, software: 52000 },
    { month: "Jul", hardware: 72000, software: 55000 },
    { month: "Aug", hardware: 69000, software: 59000 },
    { month: "Sep", hardware: 75000, software: 62000 },
    { month: "Oct", hardware: 81000, software: 65000 },
    { month: "Nov", hardware: 88000, software: 71000 },
    { month: "Dec", hardware: 94000, software: 78000 },
  ],
  categoryDistribution: [
    { name: "Hardware", value: 45 },
    { name: "Software", value: 35 },
    { name: "Upgrades", value: 20 },
  ],
};
