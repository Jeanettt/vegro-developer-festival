import Image from "next/image";
import RegistrationForm from "./components/RegistrationForm";
import SpeakersSlider from "./components/SpeakersSlider";

export default function Home() {
  return (
    <main className="min-h-screen w-full h-full relative">
      <header className="bg-[#015695] fixed top-0 w-full z-10">
        <h1 className="relative text-white text-center text-xl font-semibold py-4">
          Vegro Developer Festival 2026
        </h1>
      </header>
      <section className="relative pb-12 mt-12">
        <Image
          className=" w-full h-125 object-cover object-center fixed"
          src="/event.jpg"
          alt="Vegro Developer Festival"
          width={600}
          height={400}
        />

        <div className="z-1 text-white relative max-w-110 mx-auto text-center h-full flex flex-col gap-8 justify-center min-h-110  px-8">
          <h2 className="relative text-white text-4xl md:text-6xl font-semibold">
            Gezondheidszorg
            <br />x Tech
          </h2>
          <ul className="text-xl font-semibold">
            <li>Utrecht</li>
            <li>12 september 2026</li>
          </ul>
          <a
            href="#register"
            className="bg-[#e56a54] text-white px-5.5 py-3.75 rounded text-xl font-semibold w-full"
          >
            Registreer nu
          </a>
        </div>
      </section>
      <section className="bg-[#F1F6FB] py-24 px-8 flex flex-col items-center relative">
        <Image
          className="absolute z-1 top-0 -translate-y-full left-0 w-full h-10 md:h-25 overflow-hidden rotate-180"
          src="/waves.svg"
          alt=""
          width={600}
          height={400}
        />{" "}
        <h2
          className="mb-12 relative text-left md:text-center text-[#005695] text-3xl font-semibold inline-block
            after:content-['']
            after:absolute
            after:-bottom-3
            after:left-0
            md:after:left-1/2
            md:after:-translate-x-1/2
            after:h-0.75
            after:w-10
            after:bg-[#7ec07b]"
        >
          Over het Vegro Developer Festival
        </h2>
        <div className="flex flex-col md:flex-row w-full gap-8">
          <div className="md:w-1/2 md:p-8 text-xl">
            <p className="mb-6">
              Het Vegro Developer Festival brengt developers, engineers en
              productbouwers samen rond technologie die impact maakt in de zorg.
              Ontdek hoe moderne tools en frameworks bijdragen aan betrouwbare,
              toegankelijke en toekomstbestendige digitale oplossingen.
            </p>
            <p>
              Tijdens het evenement delen experts hun kennis over onderwerpen
              als frontend development, AI in de zorg en developer experience.
              Daarnaast is er aandacht voor accessibility en maatschappelijk
              verantwoord ondernemen (MVO), zodat technologie niet alleen
              innovatief is, maar ook inclusiever en betekenisvoller wordt.
            </p>
          </div>
          <div className="md:w-1/2 md:p-8">
              <h3 className="mb-4 text-[#005695] text-xl font-semibold">
                Onderwerpen
              </h3>
            <ul className="text-xl leading-8">
              <li className="before:content-['✔'] before:text-green-600 before:mr-2 before:inline-block">Frontend engineering</li>
              <li className="before:content-['✔'] before:text-green-600 before:mr-2 before:inline-block">Accessibility en inclusieve digitale producten</li>
              <li className="before:content-['✔'] before:text-green-600 before:mr-2 before:inline-block">AI in de zorg</li>
              <li className="before:content-['✔'] before:text-green-600 before:mr-2 before:inline-block">Technologie met maatschappelijke impact (MVO)</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-[linear-gradient(180deg,#015695_70%,#F1F6FB_70%)] py-24 px-8 flex flex-col md:items-center relative">
        <h2
          className="mb-12 relative text-left md:text-center text-white text-3xl font-semibold inline-block
            after:content-['']
            after:absolute
            after:-bottom-3
            after:left-0
            md:after:left-1/2
            md:after:-translate-x-1/2
            after:h-0.75
            after:w-10
            after:bg-[#7ec07b]"
        >
          De sprekers
        </h2>
        <SpeakersSlider />
      </section>
      <section
        id="register"
        className="bg-[#F1F6FB] pt-12 pb-24 px-8 flex flex-col items-center relative scroll-mt-20"
      >
        <h2
          className="mb-12 relative text-[#005695] text-3xl font-semibold inline-block
            after:content-['']
            after:absolute
            after:-bottom-3
            after:left-0
            md:after:left-1/2
            md:after:-translate-x-1/2
            after:h-0.75
            after:w-10
            after:bg-[#7ec07b]"
        >
          Schrijf je in voor het Vegro Developer Festival
        </h2>
        <p className="text-xl mb-10">
          Reserveer nu je plek voor een dag vol inspiratie, leren en netwerken.
        </p>
        <RegistrationForm />
      </section>
      <footer className="bg-[#015695] w-full z-10">
        <h2 className="relative text-white text-center text-xl font-semibold py-4">
          Vegro x Jeanette de Waard
        </h2>
      </footer>
    </main>
  );
}
