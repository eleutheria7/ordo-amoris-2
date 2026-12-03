
import Image from "next/image";

function PhotoFrame({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden bg-neutral-900 mb-5 lg:mb-6">

      {/* FUNDO DESFOCADO */}
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover blur-2xl scale-110 opacity-70"
        aria-hidden="true"
      />

      {/* FOTO ORIGINAL COMPLETA */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-contain z-10"
      />

    </div>
  );
}

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="relative py-16 sm:py-24 lg:py-32 bg-white"
    >
      {/* TÍTULO */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 text-center mb-14 sm:mb-20 lg:mb-24">
        <h1 className="text-3xl sm:text-4xl font-serif italic text-gray-900">
          Sobre nós
        </h1>
      </div>

      {/* LINHA CENTRAL */}
      <div
        className="
          hidden lg:block
          absolute left-1/2
          top-[200px]
          h-[calc(100%-200px)]
          border-l-2 border-dashed border-black
          transform -translate-x-1/2
        "
      />

      <div className="space-y-16 sm:space-y-24 lg:space-y-40 relative z-10">

        {/* BLOCO 1 - DIREITA */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 flex justify-center lg:justify-end">
          <div className="w-full lg:w-[45%] text-left">

            <PhotoFrame
              src="/fotos/Capa3.jpeg"
              alt="Missão"
            />

            <h2 className="text-black text-2xl sm:text-3xl font-bold mb-4">
              O que é o Ordo Amoris?
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              O Ordo Amoris é um retiro católico organizado pela juventude da Paróquia Santa Luzia de Hortolândia/SP, destinado a jovens de 12 a 19 anos.
            </p>

          </div>
        </div>

        {/* BLOCO 2 - ESQUERDA */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 flex justify-center lg:justify-start">
          <div className="w-full lg:w-[45%] text-left">

            <PhotoFrame
              src="/fotos/Capa2.jpeg"
              alt="Experiência"
            />

            <h2 className="text-black text-2xl sm:text-3xl font-bold mb-4">
              O que é Ordo Amoris
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              “Ordo Amoris” é uma expressão latina que significa “ordem do amor”. No pensamento católico, descreve a justa ordenação dos amores dentro do coração humano. Não se trata apenas de amar, mas de amar as coisas certas, na medida certa e na ordem certa, conforme o projeto de Deus.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4">
              Nesse sentido, o Ordo Amoris refere-se à harmonia interior que nasce quando o amor da pessoa está corretamente orientado. É a ordem espiritual que estrutura o coração segundo o amor divino, permitindo que a pessoa viva de forma íntegra, equilibrada e próxima de Deus.
            </p>

          </div>
        </div>

        {/* BLOCO 3 - DIREITA */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 flex justify-center lg:justify-end">
          <div className="w-full lg:w-[45%] text-left">

            <PhotoFrame
              src="/fotos/Capa4.jpeg"
              alt="Santos e o Ordenar das Paixões"
            />

            <h2 className="text-black text-2xl sm:text-3xl font-bold mb-4">
              Santos e o Ordenar das Paixões
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4">
              <strong>Santo Agostinho</strong> é um dos que mais desenvolveram a ideia do <em>ordo amoris</em>. Ele explica que o pecado nasce quando as paixões ocupam o lugar que pertence a Deus. Nossa vida se torna reta quando amamos o que deve ser amado, na ordem correta. Ordenar as paixões significa ajustar os desejos ao bem maior, unificando e pacificando o coração.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4">
              <strong>São Tomás de Aquino</strong> ensina que as paixões não são más, mas precisam ser guiadas pela razão iluminada pela graça. As virtudes da temperança e da fortaleza ajudam a moderá-las, enquanto a caridade orienta todo o amor humano ao seu fim último: Deus.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4">
              <strong>Santa Teresa de Ávila</strong> destaca que, para alcançar uma vida profunda de oração, é necessário domar os afetos. Um coração disperso e cheio de apegos não consegue se fixar em Deus. Ordenar as paixões, portanto, significa libertar-se do que ocupa espaço desnecessário na alma.
            </p>

          </div>
        </div>

        {/* BLOCO 4 - ESQUERDA */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 flex justify-center lg:justify-start">
          <div className="w-full lg:w-[45%] text-left">

            <PhotoFrame
              src="/fotos/Capa1.jpeg"
              alt="Ordenar o coração"
            />

            <h2 className="text-black text-2xl sm:text-3xl font-bold mb-4">
              O caminho para ordenar o coração
            </h2>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              <strong>São João da Cruz</strong> ensina que o desapego é essencial para ordenar o amor. Para ele, as paixões descontroladas aprisionam o coração; somente quando estão em ordem o espírito encontra verdadeira liberdade para amar com pureza.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4">
              <strong>São Francisco de Sales</strong> afirma que ordenar as paixões não é suprimi-las, mas educá-las. A verdadeira devoção integra os afetos, emoções e a vontade, orientando tudo suavemente ao bem.
            </p>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4">
              <strong>Santa Catarina de Sena</strong> ressalta que a desordem das paixões obscurece a razão e dificulta reconhecer a vontade de Deus. Para ela, o amor verdadeiro nasce quando o coração é purificado dos excessos e recolocado na verdade diante de Deus.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
