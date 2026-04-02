export const metadata = {
  title: "Privacy Policy | Sabi24",
  description: "How Sabi24 protects your data",
};

export default function PrivacyPage() {
  return (
    <div className="bg-bg-primary min-h-screen">
      <div className="bg-bg-secondary border-b border-border-primary py-20 px-4 sm:px-6 lg:px-8 text-center transition-colors">
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">Privacy Policy</h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">How Sabi24 protects your data</p>
      </div>
      
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto prose prose-sabi dark:prose-invert">
          <p className="text-sm text-text-muted mb-8 text-center">Last updated: March 2026</p>

          <div className="bg-sabi-green-bg border border-sabi-green/20 rounded-xl p-6 mb-12">
            <h2 className="text-xl font-bold mb-2 text-sabi-green-text">We no go sell your data to anybody</h2>
            <p className="text-sabi-green-text/80 mb-0">Your sales record na your own — nobody fit see am. You fit delete everything anytime you want.</p>
          </div>
          
          <div className="space-y-12 text-text-primary">
            <div>
              <h3 className="text-2xl font-bold mb-4">1. What data we collect</h3>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary m-0">
                <li><strong>Account info:</strong> email, name, business description</li>
                <li><strong>Sales data:</strong> sales records, expenses, inventory (for trader users)</li>
                <li><strong>Content data:</strong> generated posts, calendar progress (for content users)</li>
                <li><strong>Usage data:</strong> pages visited, features used (for improving Sabi24)</li>
                <li><strong>Location:</strong> country and city (for currency and language detection)</li>
                <li><strong>Device info:</strong> browser type, screen size (for bug fixing)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">2. How we use your data</h3>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary m-0">
                <li>To provide Sabi24&apos;s services (sales tracking, content generation)</li>
                <li>To improve your experience (AI learning, personalized suggestions)</li>
                <li>To send you notifications (daily summaries, reminders — you can turn these off)</li>
                <li>To understand how Sabi24 is used (anonymous analytics)</li>
                <li className="text-sabi-green font-semibold">We NEVER sell your data to anyone</li>
                <li className="text-sabi-green font-semibold">We NEVER share your individual sales data with other users or third parties</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">3. Your data stays yours</h3>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary m-0">
                <li>You can export all your data at any time (Settings → Export Data)</li>
                <li>You can delete your account and all data at any time (Settings → Delete Account)</li>
                <li>Your sales data is encrypted and only visible to you</li>
                <li>Admin can see aggregated statistics but NOT your individual sales or content</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">4. Offline data</h3>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary m-0">
                <li>When you use Sabi24 offline, your data is stored securely on your device</li>
                <li>It syncs to our servers when you reconnect</li>
                <li>If you uninstall the app, offline data is deleted from your device</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">5. Cookies and tracking</h3>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary m-0">
                <li>We use essential cookies for authentication (keeping you logged in)</li>
                <li>We use analytics to understand which features are used most</li>
                <li>We do NOT use advertising cookies or trackers</li>
                <li>We do NOT track you across other websites</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">6. Third-party services</h3>
              <ul className="list-disc pl-5 space-y-2 text-text-secondary m-0">
                <li><strong>Supabase:</strong> database and authentication</li>
                <li><strong>Vercel:</strong> hosting</li>
                <li><strong>AI providers:</strong> OpenAI/Google/Anthropic — your messages are processed to generate content but not stored by AI providers for training</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">7. Contact</h3>
              <p className="text-text-secondary">
                For privacy questions: <strong>privacy@sabi24.com</strong><br />
                For data deletion requests: <strong>privacy@sabi24.com</strong> or go to Settings → Delete Account
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
