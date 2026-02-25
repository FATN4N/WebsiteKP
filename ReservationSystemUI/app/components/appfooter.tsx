import Link from "next/link"

export default function AppFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-lg font-semibold text-primary"
            >
              Dwarawati Homestay
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Comfortable stay with local warmth and hospitality.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">
              Resources
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="https://ui.shadcn.com" className="hover:text-primary">
                  shadcn/ui
                </Link>
              </li>
              <li>
                <Link href="https://tailwindcss.com" className="hover:text-primary">
                  Tailwind CSS
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">
              Follow Us
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  GitHub
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Discord
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">
              Legal
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground md:flex-row">
          <span>
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-foreground">
              FatnanAli
            </span>
            . All rights reserved.
          </span>

          <span>
            Built by{" "}
            <a
              href="#"
              className="font-medium hover:text-primary"
            >
              FatnanAli
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
