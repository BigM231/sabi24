import { MessageSquare, Headset, Handshake } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contact Us | Sabi24",
  description: "Get in touch with the Sabi24 team",
};

export default function ContactPage() {
  return (
    <div className="bg-bg-primary min-h-screen text-text-primary">
      <div className="bg-bg-secondary border-b border-border-primary py-20 px-4 sm:px-6 lg:px-8 text-center transition-colors">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Need Help?</h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">Get in touch with the Sabi24 team</p>
      </div>
      
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="bg-bg-card border border-border-primary rounded-2xl p-8 hover:border-sabi-green transition-colors flex flex-col items-center text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-sabi-green-bg flex items-center justify-center text-sabi-green mb-6">
              <MessageSquare size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Feedback</h3>
            <p className="text-text-secondary mb-6 flex-grow">Have an idea or found a bug?</p>
            <Link href="/feedback" className="w-full py-3 rounded-full bg-bg-secondary text-text-primary border border-border-primary hover:bg-bg-tertiary transition-colors font-medium">
              Send Feedback
            </Link>
          </div>

          <div className="bg-bg-card border border-border-primary rounded-2xl p-8 hover:border-sabi-green transition-colors flex flex-col items-center text-center shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 sabi-gradient-green"></div>
            <div className="w-16 h-16 rounded-full bg-sabi-green-bg flex items-center justify-center text-sabi-green mb-6">
              <Headset size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Support</h3>
            <p className="text-text-secondary mb-6 flex-grow">Need help using Sabi24? We typically respond within 24 hours.</p>
            <div className="w-full space-y-3">
              <a href="mailto:support@sabi24.com" className="block w-full py-2.5 rounded-full sabi-gradient-green text-white font-medium shadow-md shadow-sabi-green/20 hover:shadow-sabi-green/40 transition-shadow">
                support@sabi24.com
              </a>
              <a href="#" className="block w-full py-2.5 rounded-full bg-[#25D366] text-white font-medium shadow-md shadow-[#25D366]/20 hover:shadow-[#25D366]/40 transition-shadow">
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="bg-bg-card border border-border-primary rounded-2xl p-8 hover:border-sabi-gold transition-colors flex flex-col items-center text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-sabi-gold-bg flex items-center justify-center text-sabi-gold mb-6">
              <Handshake size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Partnership</h3>
            <p className="text-text-secondary mb-6 flex-grow">Want to partner with Sabi24? For media, investment, or inquiries.</p>
            <a href="mailto:hello@sabi24.com" className="block w-full py-3 rounded-full bg-bg-secondary text-text-primary border border-border-primary hover:bg-bg-tertiary transition-colors font-medium">
              hello@sabi24.com
            </a>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-2">Is Sabi24 free?</h4>
              <p className="text-text-secondary">Yes! You can use Sabi24 for free. We&apos;ll offer paid plans with more features in the future.</p>
            </div>
            <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-2">Does it work without internet?</h4>
              <p className="text-text-secondary">Yes! Record sales and view your content offline. Data syncs when you reconnect.</p>
            </div>
            <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-2">Which languages are supported?</h4>
              <p className="text-text-secondary">English, Yoruba, Hausa, Igbo, Pidgin, Kiswahili, and isiZulu.</p>
            </div>
            <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-2">How do I track my sales?</h4>
              <p className="text-text-secondary">Open Sabi24 → Tap Track My Sales → Tap Record Sale → Enter amount → Done!</p>
            </div>
            <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-2">Can I use it on my computer?</h4>
              <p className="text-text-secondary">Yes! Sabi24 works on any device with a web browser — phone, tablet, or computer.</p>
            </div>
            <div className="bg-bg-card border border-border-primary rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-lg mb-2">How do I delete my account?</h4>
              <p className="text-text-secondary">Go to Settings → scroll to the bottom → tap Delete Account. All your data will be removed.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
