import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border-subtle bg-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">L</span>
              </div>
              <span className="font-display font-semibold text-xl tracking-tight">
                Luxe<span className="text-gradient-primary">Lounge</span>
              </span>
            </Link>
            <p className="text-foreground-secondary max-w-md leading-relaxed">
              Premium dining, gaming, and entertainment destination. Experience luxury 
              redefined through exceptional food, cutting-edge gaming, and elegant snooker.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-sm uppercase tracking-wider text-foreground-muted">
              Explore
            </h4>
            <ul className="space-y-3">
              {["Food & Drinks", "PS5 Gaming", "Snooker", "Experience"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-foreground-secondary hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App */}
          <div>
            <h4 className="font-display font-semibold mb-6 text-sm uppercase tracking-wider text-foreground-muted">
              Get the App
            </h4>
            <p className="text-foreground-secondary text-sm mb-4">
              Coming soon on Play Store
            </p>
            <div className="w-32 h-10 rounded-lg bg-surface border border-border flex items-center justify-center">
              <span className="text-xs text-foreground-muted">Coming Soon</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border-subtle mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground-muted">
            © 2024 LuxeLounge. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Contact"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-foreground-muted hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
