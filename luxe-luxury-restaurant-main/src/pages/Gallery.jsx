import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

import gallery1 from "../assets/gallery/gallery1.jpg";
import gallery2 from "../assets/gallery/gallery2.jpg";
import gallery3 from "../assets/gallery/gallery3.jpg";
import gallery4 from "../assets/gallery/gallery4.jpg";
import gallery5 from "../assets/gallery/gallery5.jpg";
import gallery6 from "../assets/gallery/gallery6.jpg";

const images = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <MainLayout>

      <div className="bg-black text-white min-h-screen">

        {/* Hero */}

        <section className="relative h-[60vh] flex items-center justify-center">

          <img
            src={gallery2}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/70"></div>

          <div className="relative text-center">

            <p className="text-[#D4AF37] uppercase tracking-[8px] mb-4">
              Luxury Moments
            </p>

            <h1 className="text-5xl md:text-7xl font-bold">
              Gallery
            </h1>

          </div>

        </section>

        {/* Gallery Grid */}

        <section className="container-luxe py-24">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {images.map((image, index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(image)}
                className="
                overflow-hidden
                rounded-2xl
                group
                cursor-pointer
                "
              >

                <img
                  src={image}
                  alt=""
                  className="
                  w-full
                  h-[500px]
                  object-cover
                  group-hover:scale-110
                  duration-700
                  "
                />

              </div>
            ))}

          </div>

        </section>

        {/* Luxury Quote */}

        <section className="pb-24 px-6">

          <div className="max-w-[1000px] mx-auto text-center">

            <p
              className="
              text-[#D4AF37]
              uppercase
              tracking-[8px]
              mb-6
              "
            >
              Experience
            </p>

            <h2
              className="
              text-4xl
              md:text-6xl
              font-bold
              leading-tight
              "
            >
              Every Corner Tells A Story Of
              Luxury, Elegance And Excellence.
            </h2>

          </div>

        </section>

        {/* Lightbox */}

        {selectedImage && (

          <div
            className="
            fixed
            inset-0
            bg-black/95
            z-[9999]

            flex
            items-center
            justify-center

            p-6
            "
            onClick={() => setSelectedImage(null)}
          >

            <button
              className="
              absolute
              top-6
              right-6

              text-white
              text-5xl
              "
            >
              ×
            </button>

            <img
              src={selectedImage}
              alt=""
              className="
              max-w-full
              max-h-[90vh]
              rounded-2xl
              "
            />

          </div>

        )}

      </div>

    </MainLayout>
  );
};

export default Gallery;