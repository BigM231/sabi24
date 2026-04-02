import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BarChart3, MessageSquare } from "lucide-react";

export const metadata = {
  title: "Home | Sabi24",
};

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("primary_feature, full_name")
    .eq("id", user.id)
    .single();

  // If user strictly selected one feature, bypass this selector
  if (profile?.primary_feature === "trader") {
    redirect("/trader/dashboard");
  } else if (profile?.primary_feature === "content") {
    redirect("/content/dashboard");
  }
  
  // If "both" or undefined, show the feature selector
  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto text-text-primary">
      <h1 className="text-3xl font-bold mb-2">Welcome, {profile?.full_name?.split(' ')[0] || 'friend'}!</h1>
      <p className="text-text-secondary mb-10 text-lg">What would you like to do today?</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Trader Card */}
        <Link href="/trader/dashboard" className="bg-bg-card border-2 border-border-primary hover:border-sabi-green rounded-3xl p-8 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-sabi-green/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <div className="w-16 h-16 rounded-full bg-sabi-green-bg flex items-center justify-center text-sabi-green mb-6 relative z-10">
            <BarChart3 size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-3 relative z-10">Track Sales</h2>
          <p className="text-text-secondary relative z-10">Record today&apos;s sales, track expenses, and view your daily profit.</p>
        </Link>
        
        {/* Content Card */}
        <Link href="/content/dashboard" className="bg-bg-card border-2 border-border-primary hover:border-info rounded-3xl p-8 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-info/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
          <div className="w-16 h-16 rounded-full bg-info-bg flex items-center justify-center text-info mb-6 relative z-10">
            <MessageSquare size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-3 relative z-10">Grow Online</h2>
          <p className="text-text-secondary relative z-10">Generate engaging social media posts to attract more customers.</p>
        </Link>
      </div>
    </div>
  );
}
