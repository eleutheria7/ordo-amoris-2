"use client";

export default function LocalRetiro() {
  return (
    <section
      id="local"
      className="bg-white py-16 sm:py-24 lg:py-32"
    >

      {/* TÍTULO */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 text-center mb-14 sm:mb-20 lg:mb-24">
        <h1 className="text-3xl sm:text-4xl font-serif italic text-gray-900">
          Local
        </h1>
      </div>

      <div
        className="
          max-w-7xl mx-auto
          px-4 sm:px-8 lg:px-10
          grid grid-cols-1 md:grid-cols-2
          gap-10 lg:gap-20
          items-center
        "
      >

        {/* MAPA */}
        <div
          className="
            rounded-2xl
            overflow-hidden
            shadow-md
            h-[300px]
            sm:h-[350px]
            lg:h-[400px]
          "
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.468631930423!2d-47.0403504!3d-22.969788599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c8cc1826d09915%3A0x60515a0eb16ca777!2sRua%20Florindo%20Matos%20Pereira%2C%20234%20-%20Parque%20Jambeiro%2C%20Campinas%20-%20SP%2C%2013042-840!5e0!3m2!1spt-BR!2sbr!4v1764040414610!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            loading="lazy"
            style={{ border: 0 }}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* TEXTO */}
        <div>

          <h2
            className="
              text-3xl sm:text-4xl
              font-serif
              text-gray-900
              mb-5 sm:mb-6
            "
          >
            Local do Retiro
          </h2>

          <p
            className="
              text-gray-600
              text-base sm:text-lg
              leading-relaxed
              mb-6
            "
          >
            Centro Social Laudato Si

          </p>

          <div className="mb-8">

            <p className="text-lg sm:text-xl font-semibold text-gray-900">
              Rua Florindo Mattos Pereira, 234
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Campinas, São Paulo <br />
              13042840
            </p>

          </div>

          <a
            href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.468631930423!2d-47.0403504!3d-22.969788599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c8cc1826d09915%3A0x60515a0eb16ca777!2sRua%20Florindo%20Matos%20Pereira%2C%20234%20-%20Parque%20Jambeiro%2C%20Campinas%20-%20SP%2C%2013042-840!5e0!3m2!1spt-BR!2sbr!4v1764040414610!5m2!1spt-BR!2sbr"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-block
              bg-emerald-400
              hover:bg-emerald-500
              transition

              px-5 sm:px-6
              py-2 sm:py-3

              text-sm sm:text-base
              font-medium

              rounded-full
              shadow-md
            "
          >
            Ver no mapa →
          </a>

        </div>

      </div>

    </section>
  );
}