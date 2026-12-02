import { MapPin, Clock } from "lucide-react"

type Zone = {
  name: string
  distance: string
  places: string
  description: string
}

type Copy = {
  eyebrow: string
  title: string
  intro: string
  zones: Zone[]
  closing: string
}

const copy: Record<"es" | "en", Copy> = {
  es: {
    eyebrow: "Turismo en Bogotá y alrededores",
    title: "Qué visitar en Bogotá y cerca de Bogotá",
    intro:
      "Bogotá es la puerta de entrada al altiplano cundiboyacense: en pocas horas pasas de la ciudad colonial a lagunas sagradas, minas de sal y pueblos patrimonio. Organizamos tu turismo en Bogotá y sus alrededores con transporte privado, conductor bilingüe y recogida en tu hotel o en el Aeropuerto El Dorado.",
    zones: [
      {
        name: "Bogotá",
        distance: "En la ciudad",
        places: "Monserrate, La Candelaria, Museo del Oro, Plaza de Bolívar, Usaquén",
        description:
          "Los imperdibles de la capital en un city tour a tu ritmo: historia, arte urbano, gastronomía y la mejor vista de Bogotá desde los 3.152 metros.",
      },
      {
        name: "Zipaquirá y la Sabana",
        distance: "Aprox. 1 h desde Bogotá",
        places: "Catedral de Sal, centro histórico de Zipaquirá, Parque Jaime Duque",
        description:
          "Uno de los planes cerca de Bogotá más buscados: la catedral subterránea de sal y, para familias, el Parque Jaime Duque en Tocancipá.",
      },
      {
        name: "Guatavita",
        distance: "Aprox. 2 h desde Bogotá",
        places: "Laguna de Guatavita, pueblo de Guatavita, embalse de Tominé",
        description:
          "La laguna de la leyenda de El Dorado y un pueblo blanco frente al embalse. Se combina fácilmente con Zipaquirá en un tour de un día.",
      },
      {
        name: "Boyacá",
        distance: "Aprox. 3 a 4 h desde Bogotá",
        places: "Villa de Leyva y sus alrededores",
        description:
          "Uno de los pueblos coloniales más bonitos de Colombia, ideal como escapada desde Bogotá de un día completo o con noche incluida.",
      },
    ],
    closing:
      "¿No sabes qué visitar? Cuéntanos cuántos días tienes y armamos contigo el recorrido por Bogotá y sus alrededores.",
  },
  en: {
    eyebrow: "Tourism in Bogotá and surroundings",
    title: "What to visit in and around Bogotá",
    intro:
      "Bogotá is the gateway to the Colombian Andes highlands: within a few hours you go from the colonial city to sacred lakes, salt mines and heritage towns. We plan your trip in Bogotá and its surroundings with private transport, a bilingual driver and pickup at your hotel or El Dorado Airport.",
    zones: [
      {
        name: "Bogotá",
        distance: "In the city",
        places: "Monserrate, La Candelaria, Gold Museum, Plaza de Bolívar, Usaquén",
        description:
          "The capital's must-sees on a city tour at your own pace: history, street art, food and the best view of Bogotá from 3,152 meters.",
      },
      {
        name: "Zipaquirá and the Savanna",
        distance: "About 1 h from Bogotá",
        places: "Salt Cathedral, Zipaquirá old town, Jaime Duque Park",
        description:
          "One of the most popular day trips from Bogotá: the underground salt cathedral and, for families, Jaime Duque Park in Tocancipá.",
      },
      {
        name: "Guatavita",
        distance: "About 2 h from Bogotá",
        places: "Guatavita Lake, Guatavita town, Tominé reservoir",
        description:
          "The lake behind the El Dorado legend and a whitewashed town by the reservoir. Easy to combine with Zipaquirá in a single day.",
      },
      {
        name: "Boyacá",
        distance: "About 3 to 4 h from Bogotá",
        places: "Villa de Leyva and surroundings",
        description:
          "One of Colombia's most beautiful colonial towns, perfect as a full-day trip from Bogotá or with an overnight stay.",
      },
    ],
    closing:
      "Not sure what to visit? Tell us how many days you have and we'll plan your route through Bogotá and its surroundings with you.",
  },
}

export function RegionTourismSection({ language }: { language: string }) {
  const t = copy[language === "es" ? "es" : "en"]

  return (
    <section id="turismo-bogota-alrededores" aria-labelledby="region-tourism-title" className="bg-background px-4 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <header className="flex max-w-3xl flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{t.eyebrow}</p>
          <h2 id="region-tourism-title" className="text-balance text-3xl font-bold text-foreground md:text-5xl">
            {t.title}
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">{t.intro}</p>
        </header>

        <ul className="grid gap-4 md:grid-cols-2">
          {t.zones.map((zone) => (
            <li key={zone.name} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold text-card-foreground">{zone.name}</h3>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                  {zone.distance}
                </span>
              </div>
              <p className="flex items-start gap-1.5 text-sm font-medium text-card-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {zone.places}
              </p>
              <p className="leading-relaxed text-muted-foreground">{zone.description}</p>
            </li>
          ))}
        </ul>

        <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{t.closing}</p>
      </div>
    </section>
  )
}
