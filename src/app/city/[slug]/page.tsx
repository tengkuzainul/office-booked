import Navbar from "@/components/Navbar";
import { cities } from "@/features/cities/data/cities.mock";
import OfficeSpaceCard from "@/features/offices/components/OfficeSpaceCard";
import { officeSpaces } from "@/features/offices/data/officeSpaces.mock";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CityDetailPage({ params }: Props) {
  const { slug } = await params;
  const city = cities.find((c) => c.slug === slug);

  if (!city) return notFound();

  const cityOffices = officeSpaces.filter(
    (office) => office.location === city.name
  );

  return (
    <>
      <Navbar />
      <header className="flex flex-col w-full">
        <section id="Hero-Banner" className="relative flex h-[434px]">
          <div
            id="Hero-Text"
            className="relative flex flex-col w-full max-w-[650px] h-fit rounded-[30px] border border-[#E0DEF7] p-10 gap-[30px] bg-white mt-[70px] ml-[calc((100%-1130px)/2)] z-10"
          >
            <h1 className="font-extrabold text-[50px] leading-[60px]">
              Great Office in <br />{" "}
              <span className="text-[#0D903A]">{city.name} City</span>
            </h1>
            <p className="text-lg leading-8 text-[#000929]">
              Kantor yang tepat dapat memberikan impact pekerjaan menjadi lebih
              baik dan sehat dalam tumbuhkan karir.
            </p>
          </div>
          <div
            id="Hero-Image"
            className="absolute right-0 w-[calc(100%-((100%-1130px)/2)-305px)] h-[434px] rounded-bl-[40px] overflow-hidden"
          >
            <Image
              width={1200}
              height={434}
              src="/assets/images/thumbnails/thumbnail-details-4.png"
              className="w-full h-full object-cover"
              alt="hero background"
            />
          </div>
        </section>
      </header>
      <section
        id="Fresh-Space"
        className="flex flex-col gap-[30px] w-full max-w-[1130px] mx-auto mt-[70px] mb-[120px]"
      >
        <h2 className="font-bold text-[32px] leading-[48px] text-nowrap">
          Browse Offices
        </h2>
        {cityOffices.length > 0 ? (
          <div className="grid grid-cols-3 gap-[30px]">
            {cityOffices.map((office) => (
              <OfficeSpaceCard key={office.id} data={office} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#E0DEF7] p-8 text-center">
            <p className="text-lg leading-8 text-[#000929]">
              Belum ada kantor di kota ini.
            </p>
            <Link
              href="/"
              className="inline-block mt-4 text-sm font-medium text-[#0D903A] hover:underline"
            >
              Kembali ke beranda
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
