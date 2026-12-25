const StatsSection = () => {
  const stats = [
    {
      value: "25+",
      label: "Years Experience",
    },
    {
      value: "50K+",
      label: "Happy Guests",
    },
    {
      value: "15",
      label: "Awards Won",
    },
    {
      value: "100+",
      label: "Signature Dishes",
    },
  ];

  return (
    <section className="bg-[#0a0a0a] py-24 md:py-32">

      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="
              bg-white/5
              border border-[#D4AF37]/10
              rounded-2xl
              p-8
              text-center
              backdrop-blur-md
              hover:-translate-y-2
              hover:border-[#D4AF37]/30
              duration-500
              "
            >

              <h2
                className="
                text-3xl
                md:text-5xl
                font-bold
                text-[#D4AF37]
                mb-4
                "
              >
                {stat.value}
              </h2>

              <p
                className="
                text-gray-400
                text-sm
                md:text-base
                "
              >
                {stat.label}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default StatsSection;