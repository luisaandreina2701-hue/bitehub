function StudentDeals() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20">
      <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-orange-400 p-10 md:p-16 text-white flex flex-col md:flex-row justify-between items-center gap-10">

        <div>
          <p className="uppercase tracking-widest text-orange-100 font-semibold">
            Exclusive Student Deals
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 leading-tight">
            Save money
            <br />
            every time you eat.
          </h2>

          <p className="mt-5 text-lg text-orange-100 max-w-lg">
            Find restaurants around BYU–Idaho offering exclusive discounts
            for students.
          </p>
        </div>

        <button className="bg-white text-orange-500 font-bold px-8 py-4 rounded-xl hover:scale-105 transition duration-300">
          Explore Deals
        </button>

      </div>
    </section>
  );
}

export default StudentDeals;