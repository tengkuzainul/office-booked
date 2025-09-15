"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

export default function OfficeHeader({
  image,
  images,
}: {
  image: string;
  images: string[];
}) {
  return (
    <section id="Gallery" className="-mb-[50px]">
      <div className="swiper w-full">
        <Swiper
          slidesPerView={"auto"}
          spaceBetween={10}
          slidesOffsetAfter={10}
          slidesOffsetBefore={10}
          grabCursor={true}
          pagination={{
            clickable: true,
          }}
          scrollbar={{ draggable: true }}
          className="swiper-wrapper"
        >
          <SwiperSlide className="swiper-slide !w-fit">
            <div className="w-[700px] h-[550px] overflow-hidden">
              <Image
                width={700}
                height={550}
                src={image}
                className="w-full h-full object-cover"
                alt="thumbnail"
              />
            </div>
          </SwiperSlide>
          {images.map((img, i) => (
            <SwiperSlide key={i} className="swiper-slide !w-fit">
              <div className="w-[700px] h-[550px] overflow-hidden">
                <Image
                  width={700}
                  height={550}
                  src={img}
                  className="w-full h-full object-cover"
                  alt={`thumbnail-${i}`}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
