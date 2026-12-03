"use client";

import Image from "next/image";
import Countdown from "../components/Countdown";

export default function Banner() {
  return (
    <div className="bg-white mt-5">
      <div className="w-[99%] mx-auto flex flex-col lg:flex-row gap-2">

        {/* BANNER */}
        <div
          className="
            order-1 lg:order-2
            w-full lg:basis-[70%]
            relative
            rounded-2xl
            overflow-hidden
            h-[350px]
            sm:h-[450px]
            lg:h-[520px]
          "
        >
          <Image
            src="/img_page/Banner.jpeg"
            alt="Banner Ordo Amoris 2027"
            fill
            className="object-cover"
            priority
          />

          {/* OVERLAY ESCURO */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* TEXTO SOBRE A IMAGEM */}
          <div
            className="
              absolute inset-0
              flex flex-col
              justify-center items-center
              text-center text-white
              px-4 sm:px-6
            "
          >
            <h1
              className="
                text-3xl sm:text-5xl lg:text-6xl
                font-bold
                mb-4
                leading-tight
              "
            >
              ORDO AMORIS 2027
            </h1>

            <h2
              className="
                text-base sm:text-xl lg:text-2xl
                mb-6
                max-w-3xl
                leading-relaxed
              "
            >
              “A misericórdia é a flor do amor.”
              <br />
              <span className="text-xs sm:text-sm lg:text-base font-normal opacity-90">
                Diário de Santa Faustina, n. 651
              </span>
            </h2>

            <p
              className="
                text-sm sm:text-lg lg:text-xl
                font-semibold
              "
            >
              23 de Janeiro de 2027
            </p>

            {/* BOTÃO DE INSCRIÇÃO - SOMENTE MOBILE */}
            <a
              href="LINK_DA_INSCRICAO"
              target="_blank"
              rel="noopener noreferrer"
              className="
                lg:hidden
                mt-4
                inline-flex
                items-center
                justify-center
                px-7 py-3
                bg-white
                text-[#252525]
                font-bold
                text-xs sm:text-sm
                tracking-wider
                rounded-full
                shadow-lg
                hover:bg-gray-200
                transition-all
                duration-300
                active:scale-95
              "
            >
              FAZER MINHA INSCRIÇÃO
            </a>
          </div>
        </div>

        {/* LADO ESQUERDO */}
        <div
          className="
            order-2 lg:order-1
            w-full lg:basis-[30%]
            flex flex-col gap-2
          "
        >

          {/* SPOTIFY */}
          <div
            className="
              order-1
              rounded-2xl
              overflow-hidden
              h-[240px]
              sm:h-[320px]
              lg:h-[403px]
              bg-[#121212]
            "
          >
            <iframe
              src="https://open.spotify.com/embed/track/60yJwkXjdIgrZztrZhSah7?utm_source=generator&theme=0"
              width="100%"
              height="100%"
              style={{ borderRadius: "12px" }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="border-0"
              title="Música do Spotify - Ordo Amoris 2027"
            />
          </div>

          {/* COUNTDOWN */}
          <div
            className="
              order-2
              rounded-2xl
              overflow-hidden
            "
          >
            <Countdown />
          </div>

        </div>

      </div>
    </div>
  );
}
