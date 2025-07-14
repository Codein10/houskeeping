import React, { useState } from 'react';
import { ShoppingCart, User, HelpCircle, Package, Calendar, ListChecks, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

const member = {
  name: 'Sunil Yadav',
  email: 'krazycleanhygiene@gmail.com',
  phone: '9540383305',
  address: 'Office No. F-02A, H-119, sector-63, Noida (U.P)',
  ordersCount: 12,
  lastOrderDate: '2024-06-01',
};

const recentOrders = [
  {
    id: 'ORD12345',
    date: '2024-06-01',
    status: 'Delivered',
    total: 899,
    items: 3,
  },
  {
    id: 'ORD12344',
    date: '2024-05-20',
    status: 'Shipped',
    total: 499,
    items: 1,
  },
  {
    id: 'ORD12343',
    date: '2024-05-10',
    status: 'Cancelled',
    total: 299,
    items: 2,
  },
];

const SIDEBAR_MENU = [
  {
    key: 'dashboard',
    label: 'Dashboard Home',
    icon: <ListChecks className="w-5 h-5 mr-2" />,
  },
  {
    key: 'orders',
    label: 'My Orders',
    icon: <Package className="w-5 h-5 mr-2" />,
    subMenu: [
      { key: 'orders-all', label: 'All Orders' },
      { key: 'orders-track', label: 'Track Order' },
    ],
  },
  {
    key: 'profile',
    label: 'Profile',
    icon: <User className="w-5 h-5 mr-2" />,
    subMenu: [
      { key: 'profile-view', label: 'View Profile' },
      { key: 'profile-edit', label: 'Edit Profile' },
      { key: 'profile-password', label: 'Change Password' },
    ],
  },
  {
    key: 'support',
    label: 'Support',
    icon: <HelpCircle className="w-5 h-5 mr-2" />,
  },
];

function DashboardHome() {
  // Pagination and search state
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(2);
  const [search, setSearch] = useState('');

  // Filtered orders
  const filteredOrders = recentOrders.filter(order =>
    order.id.toLowerCase().includes(search.toLowerCase()) ||
    order.status.toLowerCase().includes(search.toLowerCase()) ||
    order.date.includes(search)
  );
  const totalPages = Math.ceil(filteredOrders.length / pageSize);
  const paginatedOrders = filteredOrders.slice((page - 1) * pageSize, page * pageSize);

  // Reset to page 1 if search or pageSize changes
  React.useEffect(() => { setPage(1); }, [search, pageSize]);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-4">
          <ListChecks className="w-10 h-10 text-blue-600" />
          <div>
            <div className="text-2xl font-bold text-gray-900">{member.ordersCount}</div>
            <div className="text-gray-600">Orders Placed</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center gap-4">
          <Calendar className="w-10 h-10 text-green-600" />
          <div>
            <div className="text-lg font-bold text-gray-900">{member.lastOrderDate}</div>
            <div className="text-gray-600">Last Order</div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
        {/* Search and page size controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <input
            type="text"
            placeholder="Search orders (ID, status, date)"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-64 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="flex items-center gap-2">
            <label htmlFor="pageSize" className="text-gray-600 text-sm">Show</label>
            <select
              id="pageSize"
              value={pageSize}
              onChange={e => setPageSize(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              {[2, 5, 10, 20].map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
            <span className="text-gray-600 text-sm">items</span>
          </div>
        </div>
        {filteredOrders.length === 0 ? (
          <p className="text-gray-600">No orders found.</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Order ID</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Date</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Status</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Items</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOrders.map(order => (
                    <tr key={order.id} className="border-b last:border-b-0">
                      <td className="py-2 px-4 font-mono">{order.id}</td>
                      <td className="py-2 px-4">{order.date}</td>
                      <td className="py-2 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>{order.status}</span>
                      </td>
                      <td className="py-2 px-4">{order.items}</td>
                      <td className="py-2 px-4">{order.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination Controls */}
            <div className="flex justify-end items-center gap-2 mt-4">
              <button
                className="px-3 py-1 rounded bg-gray-100 text-gray-700 font-medium disabled:opacity-50"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                Previous
              </button>
              <span className="text-gray-600 text-sm">
                Page {page} of {totalPages}
              </span>
              <button
                className="px-3 py-1 rounded bg-gray-100 text-gray-700 font-medium disabled:opacity-50"
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function OrdersSection({ subSection }) {
  // Only show the full orders table if subSection is 'orders-all', otherwise show placeholder
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [search, setSearch] = useState('');
  // Move these hooks to the top level
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState(null);

  const filteredOrders = recentOrders.filter(order =>
    order.id.toLowerCase().includes(search.toLowerCase()) ||
    order.status.toLowerCase().includes(search.toLowerCase()) ||
    order.date.includes(search)
  );
  const totalPages = Math.ceil(filteredOrders.length / pageSize);
  const paginatedOrders = filteredOrders.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => { setPage(1); }, [search, pageSize]);

  if (subSection === 'orders-all') {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <input
            type="text"
            placeholder="Search orders (ID, status, date)"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-64 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="flex items-center gap-2">
            <label htmlFor="ordersPageSize" className="text-gray-600 text-sm">Show</label>
            <select
              id="ordersPageSize"
              value={pageSize}
              onChange={e => setPageSize(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              {[2, 5, 10, 20].map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
            <span className="text-gray-600 text-sm">items</span>
          </div>
        </div>
        {filteredOrders.length === 0 ? (
          <p className="text-gray-600">No orders found.</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Order ID</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Date</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Status</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Items</th>
                    <th className="py-2 px-4 text-gray-700 font-semibold">Total (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedOrders.map(order => (
                    <tr key={order.id} className="border-b last:border-b-0">
                      <td className="py-2 px-4 font-mono">{order.id}</td>
                      <td className="py-2 px-4">{order.date}</td>
                      <td className="py-2 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>{order.status}</span>
                      </td>
                      <td className="py-2 px-4">{order.items}</td>
                      <td className="py-2 px-4">{order.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination Controls */}
            <div className="flex justify-end items-center gap-2 mt-4">
              <button
                className="px-3 py-1 rounded bg-gray-100 text-gray-700 font-medium disabled:opacity-50"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                Previous
              </button>
              <span className="text-gray-600 text-sm">
                Page {page} of {totalPages}
              </span>
              <button
                className="px-3 py-1 rounded bg-gray-100 text-gray-700 font-medium disabled:opacity-50"
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
  if (subSection === 'orders-track') {
    // Track Order form and dummy status
    const handleTrack = (e) => {
      e.preventDefault();
      // Dummy tracking logic
      if (orderId.trim().toUpperCase() === 'ORD12345') {
        setStatus({
          found: true,
          status: 'Delivered',
          date: '2024-06-01',
          location: 'Noida, U.P',
          message: 'Your order has been delivered successfully.'
        });
      } else if (orderId.trim().toUpperCase() === 'ORD12344') {
        setStatus({
          found: true,
          status: 'Shipped',
          date: '2024-05-20',
          location: 'In Transit',
          message: 'Your order is on the way.'
        });
      } else {
        setStatus({ found: false });
      }
    };
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg mx-auto">
        <form onSubmit={handleTrack} className="mb-6">
          <label className="block text-gray-700 mb-2 font-medium">Enter Order ID to Track</label>
          <input
            type="text"
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            placeholder="e.g. ORD12345"
            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
            required
          />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all w-full">Track Order</button>
        </form>
        {status && (
          status.found ? (
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <div className="font-bold text-blue-700 mb-1">Order Status: {status.status}</div>
              <div className="text-gray-700 text-sm mb-1">Date: {status.date}</div>
              <div className="text-gray-700 text-sm mb-1">Location: {status.location}</div>
              <div className="text-gray-700 text-sm">{status.message}</div>
            </div>
          ) : (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded text-red-700 font-medium">Order not found. Please check the Order ID.</div>
          )
        )}
      </div>
    );
  }
  // Default placeholder for other sub-sections
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <p className="text-gray-700">Order history and tracking coming soon.</p>
    </div>
  );
}

function ProfileSection({ subSection }) {
  // State for edit profile form
  const [form, setForm] = useState({
    name: member.name,
    email: member.email,
    phone: member.phone,
    address: member.address,
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-lg p-8">
        {subSection === 'profile-edit' ? (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <h3 className="text-xl font-bold text-blue-700 mb-6 text-center">Edit Profile</h3>
            {success && <div className="mb-4 text-green-700 bg-green-50 border-l-4 border-green-400 p-3 rounded">Profile updated successfully!</div>}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all">Save</button>
          </form>
        ) : subSection === 'profile-password' ? (
          <p className="text-gray-700">Change password form coming soon.</p>
        ) : (
          <div className="space-y-2 text-gray-700">
            <div><span className="font-semibold">Name:</span> {member.name}</div>
            <div><span className="font-semibold">Email:</span> {member.email}</div>
            <div><span className="font-semibold">Phone:</span> {member.phone}</div>
            <div><span className="font-semibold">Address:</span> {member.address}</div>
          </div>
        )}
      </div>
    </div>
  );
}

function SupportSection() {
  return (
    <div>
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-gray-700">For help, contact us at <span className="font-semibold">krazycleanhygiene@gmail.com</span> or call <span className="font-semibold">9540383305</span>.</p>
      </div>
    </div>
  );
}

export const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [openMenus, setOpenMenus] = useState({});
  // Track last selected content
  const [lastContent, setLastContent] = useState({ menu: 'dashboard', sub: null });

  const handleMenuClick = (key, hasSubMenu) => {
    if (hasSubMenu) {
      toggleMenu(key);
      // Do not change content if menu has submenus
      return;
    }
    setActiveMenu(key);
    setActiveSubMenu(null);
    setLastContent({ menu: key, sub: null });
  };

  const handleSubMenuClick = (parentKey, subKey) => {
    setActiveMenu(parentKey);
    setActiveSubMenu(subKey);
    setLastContent({ menu: parentKey, sub: subKey });
  };

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getBreadcrumb = () => {
    const main = SIDEBAR_MENU.find((item) => item.key === lastContent.menu);
    let crumbs = [
      { label: 'Dashboard', key: 'dashboard' },
    ];
    if (main && main.key !== 'dashboard') {
      crumbs.push({ label: main.label, key: main.key });
      if (main.subMenu && lastContent.sub) {
        const sub = main.subMenu.find((s) => s.key === lastContent.sub);
        if (sub) crumbs.push({ label: sub.label, key: sub.key });
      }
    }
    return crumbs;
  };

  // Determine which content to show
  let content = null;
  if (lastContent.menu === 'dashboard') content = <DashboardHome />;
  else if (lastContent.menu === 'orders') content = <OrdersSection subSection={lastContent.sub} />;
  else if (lastContent.menu === 'profile') content = <ProfileSection subSection={lastContent.sub} />;
  else if (lastContent.menu === 'support') content = <SupportSection />;

  return (
    <div className="flex min-h-[80vh]">
      {/* Sidebar */}
      <div className={`fixed z-30 inset-y-0 left-0 w-64 bg-white shadow-lg border-r border-gray-100 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-200 md:relative md:translate-x-0 md:w-64 md:block`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 md:hidden">
          <span className="font-bold text-blue-700 text-lg">Dashboard Menu</span>
          <button onClick={() => setSidebarOpen(false)}><X className="w-6 h-6" /></button>
        </div>
        <nav className="px-4 py-6 space-y-2">
          {SIDEBAR_MENU.map((item) => (
            <div key={item.key}>
              <button
                className={`flex items-center w-full px-3 py-2 rounded-lg text-left font-medium transition-colors ${activeMenu === item.key && !activeSubMenu ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                onClick={() => handleMenuClick(item.key, !!item.subMenu)}
              >
                {item.icon}
                {item.label}
                {item.subMenu && (
                  openMenus[item.key] ? <ChevronUp className="ml-auto w-4 h-4" /> : <ChevronDown className="ml-auto w-4 h-4" />
                )}
              </button>
              {item.subMenu && openMenus[item.key] && (
                <div className="ml-7 mt-1 space-y-1">
                  {item.subMenu.map((sub) => (
                    <button
                      key={sub.key}
                      className={`block w-full text-left px-3 py-1 rounded text-sm font-medium transition-colors ${activeMenu === item.key && activeSubMenu === sub.key ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-blue-50'}`}
                      onClick={() => handleSubMenuClick(item.key, sub.key)}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/20 z-20 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
      {/* Main Content */}
      <div className="flex-1 p-6 w-full" style={{marginLeft: 0}}>
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2" aria-label="Breadcrumb">
          {getBreadcrumb().map((crumb, idx, arr) => (
            <span key={crumb.key} className="flex items-center">
              <span className={idx === arr.length - 1 ? 'text-blue-700 font-semibold' : 'hover:underline cursor-pointer'}>
                {crumb.label}
              </span>
              {idx < arr.length - 1 && <span className="mx-2">/</span>}
            </span>
          ))}
        </nav>
        {/* Mobile menu button */}
        <button className="md:hidden mb-4" onClick={() => setSidebarOpen(true)}>
          <Menu className="w-7 h-7 text-blue-700" />
        </button>
        {/* Section Content */}
        {content}
      </div>
    </div>
  );
}; 