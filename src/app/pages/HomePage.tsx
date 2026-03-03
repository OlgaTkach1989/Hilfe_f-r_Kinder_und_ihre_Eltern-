import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Heart, Users, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const seasons = [
  {
    title: "Frühling",
    description: "Neubeginn und Wachstum entdecken",
    image:
      "https://images.unsplash.com/photo-1769421516040-0c9b69ce3b27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHBsYXlpbmclMjBzcHJpbmclMjBvdXRkb29yc3xlbnwxfHx8fDE3NzIyNzg0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-green-400 to-blue-400",
  },
  {
    title: "Sommer",
    description: "Freude und Energie erleben",
    image:
      "https://images.unsplash.com/flagged/photo-1569084009720-3d99703aef9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwc3VtbWVyJTIwb3V0ZG9vciUyMGFjdGl2aXRpZXN8ZW58MXx8fHwxNzcyMjc4NDQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-yellow-400 to-orange-400",
  },
  {
    title: "Herbst",
    description: "Veränderungen verstehen und annehmen",
    image:
      "https://images.unsplash.com/photo-1666094324402-da8a7591453f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMGF1dHVtbiUyMGxlYXZlcyUyMHBsYXlpbmd8ZW58MXx8fHwxNzcyMjc4NDQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-orange-400 to-red-400",
  },
  {
    title: "Winter",
    description: "Ruhe und innere Stärke finden",
    image:
      "https://images.unsplash.com/photo-1610880883314-2640659555ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwd2ludGVyJTIwc25vdyUyMHBsYXlpbmd8ZW58MXx8fHwxNzcyMjc4NDQxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-blue-400 to-purple-400",
  },
];

const services = [
  {
    icon: Heart,
    title: "Coaching",
    description:
      "Individuelle Begleitung für Kinder und Jugendliche zur Entwicklung ihrer Potenziale",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Users,
    title: "Beratung",
    description:
      "Unterstützung für Eltern bei Erziehungsfragen und Familienkonflikten",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Star,
    title: "Therapie",
    description:
      "Professionelle therapeutische Unterstützung bei emotionalen Herausforderungen",
    gradient: "from-purple-500 to-indigo-500",
  },
];

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Psychologische Unterstützung
            <br />
            für Kinder & Familien
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Professionelles Coaching und Beratung für eine gesunde emotionale
            Entwicklung
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
            <Link
              to="/contact"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Termin vereinbaren</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 border-2 border-purple-600"
            >
              Mehr erfahren
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Unsere Leistungen
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                ></div>
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}
                >
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Wachsen durch die Jahreszeiten
          </h2>
          <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
            Wie die Natur sich wandelt, so entwickeln sich auch Kinder. Wir
            begleiten sie durch alle Lebensphasen.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasons.map((season, index) => (
              <div
                key={index}
                className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="aspect-[3/4] relative">
                  <ImageWithFallback
                    src={season.image}
                    alt={season.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${season.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500`}
                  ></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{season.title}</h3>
                  <p className="text-sm opacity-90">{season.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Bereit für den ersten Schritt?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Kontaktieren Sie uns für ein unverbindliches Erstgespräch
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-purple-600 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            <span>Jetzt Kontakt aufnehmen</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
