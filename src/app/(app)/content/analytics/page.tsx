import { BarChart3, TrendingUp, Users, Calendar, Award } from "lucide-react";

export const metadata = {
  title: "Content Analytics | Sabi24",
  description: "Track your social media content performance",
};

export default function ContentAnalyticsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto text-text-primary">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Content Analytics</h1>
          <p className="text-text-secondary">Track how your social media presence is growing.</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-bg-secondary border border-border-primary rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sabi-green">
            <option>This Month</option>
            <option>Last 30 Days</option>
            <option>All Time</option>
          </select>
        </div>
      </div>

      {/* Simple Mode / Top Overview */}
      <div className="bg-sabi-green-bg border border-sabi-green/20 rounded-2xl p-6 sm:p-8 mb-8 relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 opacity-10">
          <TrendingUp size={160} className="text-sabi-green" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white dark:bg-black/20 flex items-center justify-center text-sabi-green font-bold">
              👏
            </div>
            <h2 className="text-xl font-bold text-sabi-green-text">Great job this month!</h2>
          </div>
          <p className="text-lg text-text-primary leading-relaxed">
            You generated <strong className="text-sabi-green">12 new posts</strong>. Your most effective hook type was <strong className="font-bold">The Vulnerable Opener</strong>, and you posted most frequently to <strong>WhatsApp</strong>. Keep up the consistency!
          </p>
        </div>
      </div>

      {/* Standard Mode Metrics */}
      <h3 className="text-lg font-bold mb-4">Overview</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-bg-card border border-border-primary rounded-xl p-5 shadow-sm">
          <div className="text-text-muted mb-2"><BarChart3 size={20} /></div>
          <p className="text-2xl font-bold mb-1">12</p>
          <p className="text-xs text-text-secondary">Posts Generated</p>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-xl p-5 shadow-sm">
          <div className="text-sabi-gold mb-2"><Award size={20} /></div>
          <p className="text-2xl font-bold mb-1 text-sabi-gold-text">Vulnerable</p>
          <p className="text-xs text-text-secondary">Top Hook Type</p>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-xl p-5 shadow-sm">
          <div className="text-info mb-2"><Users size={20} /></div>
          <p className="text-2xl font-bold mb-1 text-info-text">WhatsApp</p>
          <p className="text-xs text-text-secondary">Top Platform</p>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-xl p-5 shadow-sm">
          <div className="text-sabi-danger mb-2"><Calendar size={20} /></div>
          <p className="text-2xl font-bold mb-1 text-sabi-danger-text">15 Days</p>
          <p className="text-xs text-text-secondary">Current Streak</p>
        </div>
      </div>

      {/* Advanced Mode Placeholders */}
      <h3 className="text-lg font-bold mb-4">Deep Insights (Beta)</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm flex items-center justify-center min-h-[300px]">
          <p className="text-text-muted font-medium text-center">
            [Chart: Posts by Status]<br/>
            <span className="text-sm font-normal">Posted vs Drafted vs Skipped</span>
          </p>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm flex items-center justify-center min-h-[300px]">
          <div className="text-center">
            <h4 className="font-bold text-lg mb-2 text-text-primary">AI Content Insight</h4>
            <p className="text-text-secondary text-sm max-w-xs mx-auto">
              Based on your data, vulnerability posts outperform educational posts by 2x for your particular audience segment. We recommend increasing the frequency of personal storytelling in Week 2.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
