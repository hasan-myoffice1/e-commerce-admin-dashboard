
import React, { useState } from 'react';
import type { Page, Order, Product, Customer } from './types';
import { ICONS } from './constants';
import { DashboardCard } from './components/DashboardCard';
import { SalesChart } from './components/SalesChart';
import { OrderStatusChart } from './components/OrderStatusChart';

// MOCK DATA
const recentOrders: Order[] = [
    { id: '#84532', customerName: 'John Doe', date: '2024-07-20', total: 150.75, status: 'Shipped', paymentMethod: 'Credit Card' },
    { id: '#84533', customerName: 'Jane Smith', date: '2024-07-20', total: 45.00, status: 'Processing', paymentMethod: 'PayPal' },
    { id: '#84534', customerName: 'Bob Johnson', date: '2024-07-19', total: 205.50, status: 'Shipped', paymentMethod: 'Credit Card' },
    { id: '#84535', customerName: 'Alice Williams', date: '2024-07-19', total: 89.99, status: 'Pending', paymentMethod: 'Stripe' },
    { id: '#84536', customerName: 'Charlie Brown', date: '2024-07-18', total: 12.25, status: 'Cancelled', paymentMethod: 'PayPal' },
    { id: '#84537', customerName: 'Diana Prince', date: '2024-07-18', total: 300.00, status: 'Shipped', paymentMethod: 'Credit Card' },
];

const allProducts: Product[] = [
    { id: 'P001', name: 'Quantum Laptop', imageUrl: 'https://picsum.photos/seed/laptop/400/400', category: 'Electronics', price: 1299.99, stock: 35, status: 'In Stock' },
    { id: 'P002', name: 'Ergo-Comfort Chair', imageUrl: 'https://picsum.photos/seed/chair/400/400', category: 'Furniture', price: 349.99, stock: 8, status: 'Low Stock' },
    { id: 'P003', name: 'Smart Fitness Watch', imageUrl: 'https://picsum.photos/seed/watch/400/400', category: 'Wearables', price: 199.99, stock: 150, status: 'In Stock' },
    { id: 'P004', name: 'Organic Coffee Beans', imageUrl: 'https://picsum.photos/seed/coffee/400/400', category: 'Groceries', price: 24.50, stock: 0, status: 'Out of Stock' },
    { id: 'P005', name: 'Designer Sunglasses', imageUrl: 'https://picsum.photos/seed/glasses/400/400', category: 'Accessories', price: 89.00, stock: 60, status: 'In Stock' },
];

const allCustomers: Customer[] = [
    { id: 'C001', name: 'John Doe', email: 'john.doe@example.com', joinDate: '2023-01-15', totalSpent: 1250.50, lastOrder: '2024-07-20' },
    { id: 'C002', name: 'Jane Smith', email: 'jane.smith@example.com', joinDate: '2023-02-20', totalSpent: 850.75, lastOrder: '2024-07-20' },
    { id: 'C003', name: 'Alice Williams', email: 'alice.w@example.com', joinDate: '2023-03-10', totalSpent: 2300.00, lastOrder: '2024-07-19' },
    { id: 'C004', name: 'Bob Johnson', email: 'bob.j@example.com', joinDate: '2023-05-01', totalSpent: 450.25, lastOrder: '2024-07-19' },
];

// Helper components defined outside main App to prevent re-renders
const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    const statusClasses: { [key: string]: string } = {
        Shipped: 'bg-green-500/20 text-green-400',
        Processing: 'bg-blue-500/20 text-blue-400',
        Pending: 'bg-yellow-500/20 text-yellow-400',
        Cancelled: 'bg-red-500/20 text-red-400',
        'In Stock': 'bg-green-500/20 text-green-400',
        'Low Stock': 'bg-yellow-500/20 text-yellow-400',
        'Out of Stock': 'bg-red-500/20 text-red-400',
    };
    return <span className={`${baseClasses} ${statusClasses[status] || 'bg-gray-500/20 text-gray-400'}`}>{status}</span>;
};


// PAGE COMPONENTS
const DashboardPage: React.FC = () => (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardCard title="Total Revenue" value="$45,231.89" change="+20.1%" changeType="increase" icon={ICONS.Analytics} />
            <DashboardCard title="Subscriptions" value="+2350" change="+180.1%" changeType="increase" icon={ICONS.Customers} />
            <DashboardCard title="Sales" value="+12,234" change="+19%" changeType="increase" icon={ICONS.Orders} />
            <DashboardCard title="Active Now" value="316" change="-2.1%" changeType="decrease" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2" /></svg>} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2">
                <SalesChart />
            </div>
            <div>
                <OrderStatusChart />
            </div>
        </div>
        <div className="mt-6">
            <RecentOrdersTable orders={recentOrders} title="Recent Orders"/>
        </div>
    </div>
);

const RecentOrdersTable: React.FC<{orders: Order[], title: string}> = ({orders, title}) => (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                        <th className="p-3">Order ID</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Total</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">Payment</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order, index) => (
                        <tr key={order.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
                            <td className="p-3 font-mono text-cyan-400">{order.id}</td>
                            <td className="p-3 text-white">{order.customerName}</td>
                            <td className="p-3">{order.date}</td>
                            <td className="p-3 text-white font-medium">${order.total.toFixed(2)}</td>
                            <td className="p-3"><StatusBadge status={order.status} /></td>
                            <td className="p-3">{order.paymentMethod}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
)

const OrdersPage: React.FC = () => <RecentOrdersTable orders={recentOrders} title="All Orders"/>;

const ProductsPage: React.FC = () => (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-white mb-4">Products</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                        <th className="p-3">Product</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Stock</th>
                        <th className="p-3">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {allProducts.map(product => (
                        <tr key={product.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
                            <td className="p-3">
                                <div className="flex items-center space-x-4">
                                    <img src={product.imageUrl} alt={product.name} className="w-12 h-12 rounded-md object-cover"/>
                                    <span className="font-bold text-white">{product.name}</span>
                                </div>
                            </td>
                            <td className="p-3">{product.category}</td>
                            <td className="p-3 text-white font-medium">${product.price.toFixed(2)}</td>
                            <td className="p-3">{product.stock}</td>
                            <td className="p-3"><StatusBadge status={product.status} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const CustomersPage: React.FC = () => (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-white mb-4">Customers</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Join Date</th>
                        <th className="p-3">Total Spent</th>
                        <th className="p-3">Last Order</th>
                    </tr>
                </thead>
                <tbody>
                    {allCustomers.map(customer => (
                        <tr key={customer.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
                            <td className="p-3 font-bold text-white">{customer.name}</td>
                            <td className="p-3">{customer.email}</td>
                            <td className="p-3">{customer.joinDate}</td>
                            <td className="p-3 font-medium text-white">${customer.totalSpent.toFixed(2)}</td>
                            <td className="p-3">{customer.lastOrder}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const AnalyticsPage: React.FC = () => (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg text-center">
        <h3 className="text-xl font-bold text-white mb-4">Advanced Analytics</h3>
        <p>Detailed analytics and reporting tools coming soon.</p>
    </div>
);

const SettingsPage: React.FC = () => (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg text-center">
        <h3 className="text-xl font-bold text-white mb-4">Settings</h3>
        <p>Configuration options will be available here.</p>
    </div>
);

const pageComponents: { [key in Page]: React.FC } = {
    Dashboard: DashboardPage,
    Orders: OrdersPage,
    Products: ProductsPage,
    Customers: CustomersPage,
    Analytics: AnalyticsPage,
    Settings: SettingsPage,
};

// Sidebar and Header Components
const Sidebar: React.FC<{ activePage: Page; setActivePage: (page: Page) => void }> = ({ activePage, setActivePage }) => {
    const navItems: Page[] = ['Dashboard', 'Orders', 'Products', 'Customers', 'Analytics', 'Settings'];
    return (
        <aside className="w-64 bg-slate-950 p-4 flex flex-col fixed h-full border-r border-slate-800">
            <div className="flex items-center mb-10">
                <div className="bg-cyan-500 p-2 rounded-lg mr-3">
                    {ICONS.Dashboard}
                </div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            </div>
            <nav className="flex-grow">
                <ul>
                    {navItems.map(item => (
                        <li key={item}>
                            <a
                                href="#"
                                onClick={(e) => { e.preventDefault(); setActivePage(item); }}
                                className={`flex items-center space-x-3 px-3 py-3 my-1 rounded-md text-slate-300 transition-all duration-200 ${activePage === item ? 'bg-cyan-500/10 text-cyan-400 font-bold' : 'hover:bg-slate-800'}`}
                            >
                                {ICONS[item]}
                                <span>{item}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="mt-auto">
                <div className="p-3 rounded-lg bg-slate-800">
                    <p className="text-sm font-semibold text-white">Upgrade to Pro</p>
                    <p className="text-xs text-slate-400 mt-1">Unlock all features and get unlimited support.</p>
                    <button className="w-full mt-3 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-md transition-colors">Upgrade</button>
                </div>
            </div>
        </aside>
    );
};

const Header: React.FC<{ pageTitle: string }> = ({ pageTitle }) => (
    <header className="bg-slate-900/80 backdrop-blur-sm p-4 flex justify-between items-center sticky top-0 z-10 border-b border-slate-800">
        <h2 className="text-2xl font-bold text-white">{pageTitle}</h2>
        <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-slate-800 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            <button className="p-2 rounded-full hover:bg-slate-800 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            </button>
            <img src="https://picsum.photos/seed/avatar/40/40" alt="User Avatar" className="w-10 h-10 rounded-full" />
        </div>
    </header>
);

// Main App Component
const App: React.FC = () => {
    const [activePage, setActivePage] = useState<Page>('Dashboard');

    const ActivePageComponent = pageComponents[activePage];

    return (
        <div className="flex min-h-screen">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />
            <main className="flex-1 ml-64">
                <Header pageTitle={activePage} />
                <div className="p-6">
                    <ActivePageComponent />
                </div>
            </main>
        </div>
    );
}

export default App;
