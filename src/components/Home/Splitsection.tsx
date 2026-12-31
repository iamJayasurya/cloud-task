'use client'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const features = [
  {
    title: "Creative Thinking",
    description: "We turn simple ideas into meaningful experiences.",
    icon: "✦",
  },
  {
    title: "Modern Technology",
    description: "We use modern tools to build better solutions.",
    icon: "⌘",
  },
  {
    title: "Reliable Support",
    description: "We stay connected and support you throughout.",
    icon: "↗",
  },
];

const projects = [
  {
    title: "Modern Workspace",
    category: "Interior Design",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
  },
  {
    title: "Creative Studio",
    category: "Creative Solutions",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c",
  },
  {
    title: "Business Environment",
    category: "Office Design",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
  },
];

export default function SplitSection() {
  return (
    <section className="py-20 px-5 md:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT SIDE - STATIC CARDS */}
          <div>

            <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
              What makes us different
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-4 leading-tight">
              We create solutions that make a difference.
            </h2>

            <p className="text-gray-500 mt-5 leading-7">
              We believe great work starts with understanding
              people, sharing ideas and building something useful.
            </p>

            {/* Static Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">

              {features.map((item, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-xl border border-gray-200 bg-white hover:shadow-md transition ${
                    index === 2 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>

                  <h3 className="font-semibold text-lg mt-5">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-2 leading-6">
                    {item.description}
                  </p>
                </div>
              ))}

            </div>
          </div>

          {/* RIGHT SIDE - CAROUSEL */}
          <div className="relative">

            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              navigation={true}
              className="splitSwiper"
            >

              {projects.map((project, index) => (
                <SwiperSlide key={index}>

                  <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[350px] md:h-[450px] object-cover"
                    />

                    <div className="p-6">
                      <p className="text-blue-600 text-sm font-medium">
                        {project.category}
                      </p>

                      <h3 className="text-2xl font-bold text-gray-900 mt-2">
                        {project.title}
                      </h3>

                      <p className="text-gray-500 mt-2 text-sm">
                        Discover how thoughtful ideas can create
                        better spaces and experiences.
                      </p>

                    </div>
                  </div>

                </SwiperSlide>
              ))}

            </Swiper>

          </div>

        </div>
      </div>
    </section>
  );
}
