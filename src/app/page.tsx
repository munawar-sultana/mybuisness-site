export default function Home() {
  return (
    <section className="text-center py-20.bg -gradient-to-r from-blue-100 via-pink-100 to-purple-100">
      <h2 className="text-5xl font-extrabold text-blue-800 mb-6 drop-shadow-sm">
        Welcome to Munawar Sultana Business
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
        Empowering businesses with modern digital solutions.  
        Let’s grow together with innovation, design, and technology.
      </p>
      <button>Explore Our Services</button>

      <div className="mt-12">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1000"
          alt="Business Banner"
          className="mx-auto rounded-2xl shadow-xl w-full max-w-3xl"
        />
      </div>
    </section>
  );
}
