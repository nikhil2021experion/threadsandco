
// import {
//   IndianRupee,
//   ShoppingBag,
//   Shirt,
//   AlertTriangle,
//   ArrowUpRight,
//   ArrowDownRight,
// } from "lucide-react";

// const summaryCards = [
//   {
//     title: "Total Revenue",
//     value: "₹1,24,500",
//     change: "+12.5%",
//     trend: "up",
//     description: "Compared to last month",
//     icon: IndianRupee,
//   },
//   {
//     title: "Total Orders",
//     value: "156",
//     change: "+8.2%",
//     trend: "up",
//     description: "Compared to last month",
//     icon: ShoppingBag,
//   },
//   {
//     title: "Total Products",
//     value: "42",
//     change: "4",
//     trend: "up",
//     description: "New products this month",
//     icon: Shirt,
//   },
//   {
//     title: "Low Stock Items",
//     value: "6",
//     change: "Needs attention",
//     trend: "down",
//     description: "Products running low",
//     icon: AlertTriangle,
//   },
// ];

// const recentOrders = [
//   {
//     id: "#TH1025",
//     customer: "Rahul Menon",
//     product: "Classic White Oversized",
//     amount: "₹899",
//     status: "Delivered",
//   },
//   {
//     id: "#TH1024",
//     customer: "Arjun Kumar",
//     product: "Essential Black Oversized",
//     amount: "₹1,198",
//     status: "Processing",
//   },
//   {
//     id: "#TH1023",
//     customer: "Ananya Nair",
//     product: "Navy Blue Regular Fit",
//     amount: "₹599",
//     status: "Shipped",
//   },
//   {
//     id: "#TH1022",
//     customer: "Vishnu Raj",
//     product: "Olive Green Oversized",
//     amount: "₹899",
//     status: "Delivered",
//   },
// ];

// const lowStockProducts = [
//   { name: "Classic White Oversized", variant: "White / M", stock: 2 },
//   { name: "Essential Black Oversized", variant: "Black / L", stock: 3 },
//   { name: "Navy Blue Regular Fit", variant: "Navy / XL", stock: 1 },
//   { name: "Olive Green Oversized", variant: "Olive / S", stock: 4 },
// ];

// export default function AdminDashboardPage() {
//   return (
//     <div className="space-y-8">
//       {/* Welcome */}
//       <div>
//         <h2 className="text-2xl font-medium">
//           Welcome to THREADS. & Co
//         </h2>
//         <p className="mt-2 text-sm text-[#879397]">
//           Here's what's happening with your T-shirt store.
//         </p>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
//         {summaryCards.map((card) => {
//           const Icon = card.icon;
//           const TrendIcon =
//             card.trend === "up" ? ArrowUpRight : ArrowDownRight;

//           return (
//             <div
//               key={card.title}
//               className="rounded-sm border border-[#36505A] bg-[#172F38] p-5"
//             >
//               <div className="flex items-center justify-between">
//                 <p className="text-sm text-[#AAB4B6]">
//                   {card.title}
//                 </p>

//                 <div className="rounded-sm bg-[#C7B995]/10 p-2 text-[#C7B995]">
//                   <Icon size={19} />
//                 </div>
//               </div>

//               <h3 className="mt-5 text-2xl font-semibold">
//                 {card.value}
//               </h3>

//               <div className="mt-3 flex items-center gap-1 text-xs">
//                 <TrendIcon
//                   size={15}
//                   className={
//                     card.trend === "up"
//                       ? "text-emerald-400"
//                       : "text-amber-400"
//                   }
//                 />

//                 <span
//                   className={
//                     card.trend === "up"
//                       ? "text-emerald-400"
//                       : "text-amber-400"
//                   }
//                 >
//                   {card.change}
//                 </span>

//                 <span className="text-[#879397]">
//                   {card.description}
//                 </span>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Recent Orders and Low Stock */}
//       <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
//         {/* Recent Orders */}
//         <section className="overflow-hidden rounded-sm border border-[#36505A] bg-[#172F38]">
//           <div className="flex items-center justify-between border-b border-[#36505A] p-5">
//             <div>
//               <h3 className="text-lg font-medium">Recent Orders</h3>
//               <p className="mt-1 text-xs text-[#879397]">
//                 Latest customer orders
//               </p>
//             </div>

//             <button className="text-sm text-[#C7B995] hover:underline">
//               View All
//             </button>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm">
//               <thead className="bg-[#10272F] text-xs text-[#879397]">
//                 <tr>
//                   <th className="px-5 py-4 font-medium">Order ID</th>
//                   <th className="px-5 py-4 font-medium">Customer</th>
//                   <th className="px-5 py-4 font-medium">Amount</th>
//                   <th className="px-5 py-4 font-medium">Status</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {recentOrders.map((order) => (
//                   <tr
//                     key={order.id}
//                     className="border-t border-[#36505A]"
//                   >
//                     <td className="whitespace-nowrap px-5 py-4 text-[#C7B995]">
//                       {order.id}
//                     </td>

//                     <td className="whitespace-nowrap px-5 py-4">
//                       <p>{order.customer}</p>
//                       <p className="mt-1 text-xs text-[#879397]">
//                         {order.product}
//                       </p>
//                     </td>

//                     <td className="whitespace-nowrap px-5 py-4">
//                       {order.amount}
//                     </td>

//                     <td className="whitespace-nowrap px-5 py-4">
//                       <span
//                         className={`rounded-full px-2.5 py-1 text-xs ${
//                           order.status === "Delivered"
//                             ? "bg-emerald-500/10 text-emerald-400"
//                             : order.status === "Shipped"
//                               ? "bg-blue-500/10 text-blue-400"
//                               : "bg-amber-500/10 text-amber-400"
//                         }`}
//                       >
//                         {order.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </section>

//         {/* Low Stock */}
//         <section className="rounded-sm border border-[#36505A] bg-[#172F38]">
//           <div className="border-b border-[#36505A] p-5">
//             <h3 className="text-lg font-medium">Low Stock Alerts</h3>
//             <p className="mt-1 text-xs text-[#879397]">
//               Products that need restocking
//             </p>
//           </div>

//           <div className="divide-y divide-[#36505A]">
//             {lowStockProducts.map((product) => (
//               <div
//                 key={`${product.name}-${product.variant}`}
//                 className="flex items-center justify-between gap-3 p-4"
//               >
//                 <div className="min-w-0">
//                   <p className="truncate text-sm font-medium">
//                     {product.name}
//                   </p>
//                   <p className="mt-1 text-xs text-[#879397]">
//                     {product.variant}
//                   </p>
//                 </div>

//                 <span className="whitespace-nowrap rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
//                   {product.stock} left
//                 </span>
//               </div>
//             ))}
//           </div>

//           <div className="border-t border-[#36505A] p-4">
//             <button className="text-sm text-[#C7B995] hover:underline">
//               Manage Inventory
//             </button>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }





import {
  IndianRupee,
  ShoppingBag,
  Shirt,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import "./admin-dashboard.css";

const summaryCards = [
  {
    title: "Total Revenue",
    value: "₹1,24,500",
    change: "+12.5%",
    trend: "up",
    description: "Compared to last month",
    icon: IndianRupee,
  },
  {
    title: "Total Orders",
    value: "156",
    change: "+8.2%",
    trend: "up",
    description: "Compared to last month",
    icon: ShoppingBag,
  },
  {
    title: "Total Products",
    value: "42",
    change: "4",
    trend: "up",
    description: "New products this month",
    icon: Shirt,
  },
  {
    title: "Low Stock Items",
    value: "6",
    change: "Needs attention",
    trend: "down",
    description: "Products running low",
    icon: AlertTriangle,
  },
];

const recentOrders = [
  {
    id: "#TH1025",
    customer: "Rahul Menon",
    product: "Classic White Oversized",
    amount: "₹899",
    status: "Delivered",
  },
  {
    id: "#TH1024",
    customer: "Arjun Kumar",
    product: "Essential Black Oversized",
    amount: "₹1,198",
    status: "Processing",
  },
  {
    id: "#TH1023",
    customer: "Ananya Nair",
    product: "Navy Blue Regular Fit",
    amount: "₹599",
    status: "Shipped",
  },
  {
    id: "#TH1022",
    customer: "Vishnu Raj",
    product: "Olive Green Oversized",
    amount: "₹899",
    status: "Delivered",
  },
];

const lowStockProducts = [
  { name: "Classic White Oversized", variant: "White / M", stock: 2 },
  { name: "Essential Black Oversized", variant: "Black / L", stock: 3 },
  { name: "Navy Blue Regular Fit", variant: "Navy / XL", stock: 1 },
  { name: "Olive Green Oversized", variant: "Olive / S", stock: 4 },
];

export default function AdminDashboardPage() {
  return (
    <div className="admin-dashboard">
      {/* Welcome */}
      <div>
        <h2 className="admin-dashboard-title">Welcome to THREADS. & Co</h2>
        <p className="admin-dashboard-subtitle">
          Here's what's happening with your T-shirt store.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="admin-stats-grid">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          const TrendIcon = card.trend === "up" ? ArrowUpRight : ArrowDownRight;
          const isUp = card.trend === "up";

          return (
            <div key={card.title} className="admin-stat-card">
              <div className="admin-stat-top">
                <p className="admin-stat-title">{card.title}</p>

                <div className="admin-stat-icon-wrap">
                  <Icon size={19} />
                </div>
              </div>

              <h3 className="admin-stat-value">{card.value}</h3>

              <div className="admin-stat-footer">
                <TrendIcon
                  size={15}
                  className={isUp ? "admin-trend-up" : "admin-trend-down"}
                />

                <span className={isUp ? "admin-trend-up" : "admin-trend-down"}>
                  {card.change}
                </span>

                <span className="admin-stat-desc">{card.description}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders and Low Stock */}
      <div className="admin-panels-grid">
        {/* Recent Orders */}
        <section className="admin-panel admin-orders-panel">
          <div className="admin-panel-header admin-orders-header">
            <div>
              <h3 className="admin-panel-title">Recent Orders</h3>
              <p className="admin-panel-subtitle">Latest customer orders</p>
            </div>

            <button type="button" className="admin-action-link">
              View All
            </button>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead className="admin-table-head">
                <tr>
                  <th className="admin-th">Order ID</th>
                  <th className="admin-th">Customer</th>
                  <th className="admin-th">Amount</th>
                  <th className="admin-th">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => {
                  const statusClass =
                    order.status === "Delivered"
                      ? "admin-badge-delivered"
                      : order.status === "Shipped"
                        ? "admin-badge-shipped"
                        : "admin-badge-processing";

                  return (
                    <tr key={order.id} className="admin-tr">
                      <td className="admin-td admin-order-id">{order.id}</td>

                      <td className="admin-td">
                        <p>{order.customer}</p>
                        <p className="admin-order-product">{order.product}</p>
                      </td>

                      <td className="admin-td">{order.amount}</td>

                      <td className="admin-td">
                        <span className={`admin-status-badge ${statusClass}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Low Stock */}
        <section className="admin-panel">
          <div className="admin-panel-header">
            <h3 className="admin-panel-title">Low Stock Alerts</h3>
            <p className="admin-panel-subtitle">
              Products that need restocking
            </p>
          </div>

          <div className="admin-stock-list">
            {lowStockProducts.map((product) => (
              <div
                key={`${product.name}-${product.variant}`}
                className="admin-stock-item"
              >
                <div className="admin-stock-info">
                  <p className="admin-stock-name">{product.name}</p>
                  <p className="admin-stock-variant">{product.variant}</p>
                </div>

                <span className="admin-stock-badge">
                  {product.stock} left
                </span>
              </div>
            ))}
          </div>

          <div className="admin-panel-footer">
            <button type="button" className="admin-action-link">
              Manage Inventory
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}