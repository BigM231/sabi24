import { Download, Share, MoreVertical, Smartphone } from "lucide-react";

export const metadata = {
  title: "Install Sabi24 App | Offline PWA",
  description: "Install Sabi24 on your phone to use it offline without needing an app store.",
};

export default function InstallPage() {
  return (
    <div className="bg-bg-primary min-h-screen text-text-primary">
      <div className="bg-bg-secondary border-b border-border-primary py-20 px-4 sm:px-6 lg:px-8 text-center transition-colors">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Install Sabi24 on Your Phone</h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">Use Sabi24 like a real app — no app store needed!</p>
      </div>
      
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          
          {/* Android Column */}
          <div className="bg-bg-card border border-border-primary rounded-3xl p-8 sm:p-10 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 text-border-secondary group-hover:text-sabi-green/20 transition-colors">
              <Smartphone size={100} strokeWidth={1} />
            </div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 relative">
              <span className="text-sabi-green">Android</span> (Chrome)
            </h2>
            <ol className="space-y-6 relative">
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                <div>
                  <p className="font-medium">Open <strong className="text-sabi-green">sabi24.com</strong> in Chrome</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                <div>
                  <p className="font-medium flex items-center gap-2">Tap the three dots menu <MoreVertical size={16} className="text-text-muted" /> at top right</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                <div>
                  <p className="font-medium">Tap &quot;Add to Home Screen&quot; or &quot;Install App&quot;</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">4</div>
                <div>
                  <p className="font-medium">Tap &quot;Install&quot;</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full sabi-green-bg flex items-center justify-center font-bold text-sabi-green text-sm shrink-0">5</div>
                <div>
                  <p className="font-bold text-sabi-green-text">Sabi24 now appears on your home screen!</p>
                </div>
              </li>
            </ol>
          </div>

          {/* iPhone Column */}
          <div className="bg-bg-card border border-border-primary rounded-3xl p-8 sm:p-10 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 text-border-secondary group-hover:text-sabi-gold/20 transition-colors">
              <Smartphone size={100} strokeWidth={1} />
            </div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 relative">
              <span className="text-sabi-gold">iPhone</span> (Safari)
            </h2>
            <ol className="space-y-6 relative">
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">1</div>
                <div>
                  <p className="font-medium">Open <strong className="text-sabi-gold">sabi24.com</strong> in Safari</p>
                  <p className="text-sm text-text-muted mt-1">(Must be Safari, not Chrome)</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">2</div>
                <div>
                  <p className="font-medium flex items-center gap-2">Tap the Share button <Share size={16} className="text-text-muted" /> at bottom</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">3</div>
                <div>
                  <p className="font-medium">Scroll down and tap &quot;Add to Home Screen&quot;</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-bg-secondary border border-border-primary flex items-center justify-center font-bold text-sm shrink-0">4</div>
                <div>
                  <p className="font-medium">Tap &quot;Add&quot;</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-sabi-gold-bg flex items-center justify-center font-bold text-sabi-gold text-sm shrink-0">5</div>
                <div>
                  <p className="font-bold text-sabi-gold-text">Sabi24 now appears on your home screen!</p>
                </div>
              </li>
            </ol>
          </div>

        </div>

        <div className="bg-bg-tertiary rounded-3xl p-8 sm:p-12 text-center border border-border-primary">
          <div className="w-16 h-16 rounded-full bg-bg-primary border border-border-primary flex items-center justify-center mx-auto mb-6 text-sabi-green">
            <Download size={32} />
          </div>
          <h2 className="text-3xl font-bold mb-8">Why install Sabi24?</h2>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div>
              <h4 className="font-bold mb-2 flex items-center gap-2"><span className="text-sabi-green">✓</span> Works offline</h4>
              <p className="text-sm text-text-secondary">Keep tracking sales even when your data is finished.</p>
            </div>
            <div>
              <h4 className="font-bold mb-2 flex items-center gap-2"><span className="text-sabi-green">✓</span> Opens instantly</h4>
              <p className="text-sm text-text-secondary">One tap on your home screen and you&apos;re in.</p>
            </div>
            <div>
              <h4 className="font-bold mb-2 flex items-center gap-2"><span className="text-sabi-green">✓</span> Saves space</h4>
              <p className="text-sm text-text-secondary">Takes almost zero space on your phone compared to Play Store apps.</p>
            </div>
            <div>
              <h4 className="font-bold mb-2 flex items-center gap-2"><span className="text-sabi-green">✓</span> Always updated</h4>
              <p className="text-sm text-text-secondary">You never have to download updates manually.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
