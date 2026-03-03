import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import {
  ChevronDown,
  Award,
  Heart,
  Users,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Für welches Alter bieten Sie Unterstützung an?",
    answer:
      "Wir arbeiten mit Kindern und Jugendlichen im Alter von 3 bis 18 Jahren sowie deren Familien. Jedes Alter bringt eigene Herausforderungen mit sich, und wir passen unsere Methoden individuell an.",
  },
  {
    question: "Wie lange dauert eine Sitzung?",
    answer:
      "Eine typische Sitzung dauert 50 bis 60 Minuten. Bei jüngeren Kindern können auch kürzere Einheiten von 30-40 Minuten sinnvoll sein. Die Häufigkeit besprechen wir gemeinsam nach dem Erstgespräch.",
  },
  {
    question: "Werden die Kosten von der Krankenkasse übernommen?",
    answer:
      "Als psychologische Beratung und Coaching werden unsere Leistungen in der Regel nicht von gesetzlichen Krankenkassen übernommen. Private Zusatzversicherungen decken manchmal einen Teil der Kosten ab. Wir informieren Sie gerne detailliert.",
  },
  {
    question: "Was ist der Unterschied zwischen Coaching und Therapie?",
    answer:
      "Coaching konzentriert sich auf die Entwicklung von Ressourcen und das Erreichen von Zielen. Therapie behandelt psychische Störungen und Erkrankungen. Wir beraten Sie gerne, welches Angebot für Ihre Situation am besten geeignet ist.",
  },
  {
    question: "Müssen Eltern bei den Sitzungen dabei sein?",
    answer:
      "Das hängt vom Alter des Kindes und der Zielsetzung ab. Bei jüngeren Kindern sind Elterngespräche oft integriert. Jugendliche arbeiten meist eigenständig, mit regelmäßigen Elterngesprächen nach Bedarf.",
  },
  {
    question: "Wie schnell kann ich einen Termin bekommen?",
    answer:
      "In der Regel können wir Ihnen innerhalb von 1-2 Wochen einen Termin anbieten. In dringenden Fällen bemühen wir uns um zeitnahe Lösungen. Kontaktieren Sie uns einfach.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Empathie",
    description: "Wir begegnen jedem Kind und jeder Familie mit Verständnis",
  },
  {
    icon: Award,
    title: "Professionalität",
    description: "Fundierte Ausbildung und kontinuierliche Weiterbildung",
  },
  {
    icon: Users,
    title: "Partnerschaft",
    description: "Wir arbeiten gemeinsam mit Familien an Lösungen",
  },
  {
    icon: BookOpen,
    title: "Wissen",
    description: "Evidenzbasierte Methoden und moderne Ansätze",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-purple-600 transition-colors"
      >
        <span className="text-lg font-semibold pr-4">{question}</span>
        <ChevronDown
          className={`flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          size={24}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-gray-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white rounded-full shadow-md mb-6">
            <Sparkles className="text-purple-600" size={20} />
            <span className="text-purple-600 font-semibold">Über uns</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Gemeinsam wachsen
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            Mit Herz, Kompetenz und langjähriger Erfahrung unterstützen wir
            Kinder, Jugendliche und ihre Familien auf ihrem Weg zu emotionaler
            Gesundheit und persönlicher Entwicklung.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Unsere Philosophie
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Kinder sind wie Bäume – sie brauchen starke Wurzeln, um zu
                wachsen und zu gedeihen. Unsere Aufgabe ist es, Kindern und
                ihren Familien zu helfen, diese Wurzeln zu entwickeln und zu
                stärken.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Wir glauben daran, dass jedes Kind einzigartig ist und sein
                eigenes Tempo der Entwicklung hat. Durch einen ganzheitlichen
                Ansatz, der sowohl das Kind als auch sein familiäres Umfeld
                einbezieht, schaffen wir nachhaltige Veränderungen.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Mit evidenzbasierten Methoden, viel Einfühlungsvermögen und
                einem ressourcenorientierten Ansatz begleiten wir Sie auf Ihrem
                Weg.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 opacity-20 absolute inset-0 blur-3xl"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  {values.map((value, index) => (
                    <div
                      key={index}
                      className="text-center p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <value.icon className="text-white" size={24} />
                      </div>
                      <h3 className="font-semibold mb-2 text-gray-800">
                        {value.title}
                      </h3>
                      <p className="text-xs text-gray-600">
                        {value.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Häufig gestellte Fragen
          </h2>
          <p className="text-center text-gray-600 text-lg mb-12">
            Antworten auf die wichtigsten Fragen zu unserer Arbeit
          </p>
          <div className="bg-white rounded-3xl shadow-xl p-8">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div className="p-8">
              <div className="text-5xl font-bold mb-2">10+</div>
              <div className="text-xl opacity-90">Jahre Erfahrung</div>
            </div>
            <div className="p-8">
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-xl opacity-90">Familien begleitet</div>
            </div>
            <div className="p-8">
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-xl opacity-90">Zufriedenheitsrate</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
