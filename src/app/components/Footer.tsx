import { Mail, Phone, MapPin, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              KinderCoaching
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Professionelle psychologische Unterstützung und Beratung für
              Kinder und ihre Familien. Wir begleiten Sie auf Ihrem Weg.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Schnelllinks</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/"
                  className="text-gray-300 hover:text-purple-300 transition-colors"
                >
                  Startseite
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-purple-300 transition-colors"
                >
                  Über uns
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-300 hover:text-purple-300 transition-colors"
                >
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-purple-300" />
                <span className="text-gray-300">info@kindercoaching.de</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-purple-300" />
                <span className="text-gray-300">+49 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin size={16} className="text-purple-300" />
                <span className="text-gray-300">Berlin, Deutschland</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p className="flex items-center justify-center space-x-1">
            <span>© 2026 KinderCoaching. Erstellt mit</span>
            <Heart size={16} className="text-red-400" fill="currentColor" />
            <span>für Familien</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
