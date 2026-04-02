"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  Search, Filter, ArrowUpDown, 
  MapPin, Calendar, Activity, Wallet, 
  Sparkles, Loader2, MoreVertical
} from "lucide-react";
import { motion } from "framer-motion";

interface UserProfile {
  id: string;
  full_name: string;
  business_name: string;
  currency: string;
  created_at: string;
  city: string | null;
  country: string | null;
  primary_feature: string;
  total_sales: number;
  total_posts: number;
  last_active: string | null;
}

export default function UserManagement() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState<keyof UserProfile>("created_at");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch('/api/admin/users');
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users", err);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter(u => 
      u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.business_name?.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (!valA) return 1;
      if (!valB) return -1;
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [users, searchTerm, sortKey, sortOrder]);

  const toggleSort = (key: keyof UserProfile) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("desc");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sabi-green" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-1">User Management</h1>
          <p className="text-text-secondary">Track and manage all Sabi24 accounts.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-bg-card border border-border-primary px-3 py-1.5 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sabi-green" />
            <span className="text-xs font-bold text-text-primary uppercase tracking-wider">{users.length} Total Users</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or business..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 bg-bg-card border border-border-primary rounded-2xl pl-12 pr-4 text-text-primary focus:ring-2 focus:ring-sabi-green/20 focus:border-sabi-green transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button className="h-12 px-6 bg-bg-card border border-border-primary rounded-2xl text-sm font-bold text-text-secondary flex items-center gap-2 hover:border-sabi-green transition-colors whitespace-nowrap">
            <Filter size={18} /> Filter Status
          </button>
          <button className="h-12 px-6 bg-bg-card border border-border-primary rounded-2xl text-sm font-bold text-text-secondary flex items-center gap-2 hover:border-sabi-green transition-colors whitespace-nowrap">
            <Calendar size={18} /> Date Range
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="bg-bg-card border border-border-primary rounded-3xl overflow-hidden shadow-sm overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-bg-secondary/30 text-text-muted text-xs font-bold uppercase tracking-widest border-b border-border-primary">
              <th className="px-6 py-5 cursor-pointer hover:text-text-primary transition-colors" onClick={() => toggleSort('full_name')}>
                <div className="flex items-center gap-2">User <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-5 cursor-pointer hover:text-text-primary transition-colors" onClick={() => toggleSort('city')}>
                <div className="flex items-center gap-2">Region <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-5 cursor-pointer hover:text-text-primary transition-colors text-center" onClick={() => toggleSort('primary_feature')}>
                <div className="flex items-center justify-center gap-2">Feature <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-5 cursor-pointer hover:text-text-primary transition-colors" onClick={() => toggleSort('total_sales')}>
                <div className="flex items-center gap-2">Activity <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-5 cursor-pointer hover:text-text-primary transition-colors" onClick={() => toggleSort('created_at')}>
                <div className="flex items-center gap-2">Joined <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-primary">
            {filteredUsers.map((user, i) => (
              <motion.tr 
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="hover:bg-bg-secondary/30 transition-colors group cursor-pointer"
                onClick={() => setSelectedUser(selectedUser === user.id ? null : user.id)}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-sabi-green/10 flex items-center justify-center text-sabi-green font-bold text-sm">
                      {user.full_name?.charAt(0) || '?'}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-text-primary">{user.full_name || 'Anonymous'}</div>
                      <div className="text-[11px] font-medium text-text-muted">{user.business_name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col text-xs">
                    <div className="text-text-primary flex items-center gap-1">
                      <MapPin size={12} className="text-text-muted" /> {user.city || 'N/A'}
                    </div>
                    <div className="text-text-muted mt-0.5">{user.country || 'Unknown'}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    user.primary_feature === 'trader' ? 'bg-sabi-green/10 text-sabi-green' :
                    user.primary_feature === 'content' ? 'bg-purple-500/10 text-purple-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    {user.primary_feature || 'Both'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                      <Wallet size={14} className="text-sabi-green mb-0.5" />
                      <span className="text-xs font-bold text-text-primary">{user.total_sales}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Sparkles size={14} className="text-purple-500 mb-0.5" />
                      <span className="text-xs font-bold text-text-primary">{user.total_posts}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Activity size={14} className="text-blue-500 mb-0.5" />
                      <span className="text-[10px] font-bold text-text-muted">
                        {user.last_active ? 'Active' : 'New'}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-xs text-text-secondary">
                    {new Date(user.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-xl transition-all">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
          <div className="py-20 text-center">
            <Activity className="mx-auto text-text-muted opacity-20 mb-4" size={48} />
            <p className="text-text-muted">No users found matching your search</p>
          </div>
        )}
      </div>

      {/* Selected User Drawer / Overlay Mockup logic here */}
    </div>
  );
}
