"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function SpeakersSlider() {
  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      ><SwiperSlide>
  <div className="relative w-full h-120 rounded overflow-hidden">
    <Image
      src="/eva.jpg"
      alt="Eva Janssen"
      width={600}
      height={400}
      className="object-cover h-1/2"
    />
    <div className="h-1/2 bg-white p-8">
      <h3 className="mb-4 text-[#005695] text-xl font-semibold">
        Eva Janssen
      </h3>
      <p className="text-xl mb-10">
        Senior Frontend Engineer. Eva deelt hoe moderne React-architecturen
        helpen bij het bouwen van schaalbare en toegankelijke webapplicaties.
      </p>
    </div>
  </div>
</SwiperSlide>

<SwiperSlide>
  <div className="relative w-full h-120 rounded overflow-hidden">
    <Image
      src="/milan.jpg"
      alt="Milan Verhoeven"
      width={600}
      height={400}
      className="object-cover h-1/2"
    />
    <div className="h-1/2 bg-white p-8">
      <h3 className="mb-4 text-[#005695] text-xl font-semibold">
        Milan Verhoeven
      </h3>
      <p className="text-xl mb-10">
        Platform Engineer. Milan vertelt hoe betrouwbare API’s en goede
        architectuur essentieel zijn voor digitale oplossingen in de zorg.
      </p>
    </div>
  </div>
</SwiperSlide>

<SwiperSlide>
  <div className="relative w-full h-120 rounded overflow-hidden">
    <Image
      src="/nora.jpg"
      alt="Nora El Idrissi"
      width={600}
      height={400}
      className="object-cover h-1/2"
    />
    <div className="h-1/2 bg-white p-8">
      <h3 className="mb-4 text-[#005695] text-xl font-semibold">
        Nora El Idrissi
      </h3>
      <p className="text-xl mb-10">
        AI Product Engineer. Nora laat zien hoe AI en data-analyse bijdragen
        aan betere besluitvorming en innovatie binnen de zorgsector.
      </p>
    </div>
  </div>
</SwiperSlide>

<SwiperSlide>
  <div className="relative w-full h-120 rounded overflow-hidden">
    <Image
      src="/thomas.jpg"
      alt="Thomas de Bruin"
      width={600}
      height={400}
      className="object-cover h-1/2"
    />
    <div className="h-1/2 bg-white p-8">
      <h3 className="mb-4 text-[#005695] text-xl font-semibold">
        Thomas de Bruin
      </h3>
      <p className="text-xl mb-10">
        Engineering Manager. Thomas bespreekt hoe developer experience teams
        helpt sneller en met meer kwaliteit software te bouwen.
      </p>
    </div>
  </div>
</SwiperSlide>

<SwiperSlide>
  <div className="relative w-full h-120 rounded overflow-hidden">
    <Image
      src="/sophie.jpg"
      alt="Sophie van Dijk"
      width={600}
      height={400}
      className="object-cover h-1/2"
    />
    <div className="h-1/2 bg-white p-8">
      <h3 className="mb-4 text-[#005695] text-xl font-semibold">
        Sophie van Dijk
      </h3>
      <p className="text-xl mb-10">
        Accessibility Specialist. Sophie laat zien hoe inclusieve digitale
        producten bijdragen aan betere toegankelijkheid voor iedereen.
      </p>
    </div>
  </div>
</SwiperSlide>
      </Swiper>
    </div>
  );
}
