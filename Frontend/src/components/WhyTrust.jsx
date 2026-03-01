const WhyTrust = () => {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold text-primary mb-12">
        Why Choose Vrajuna?
      </h2>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        <div className="p-6 bg-white border rounded-xl hover:shadow-xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-xl font-semibold mb-2"> Organic Feed</h3>
          <p>Cows are fed with natural and healthy diet.</p>
        </div>

        <div className="p-6 bg-white border rounded-xl hover:shadow-xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-xl font-semibold mb-2"> Quality Tested</h3>
          <p>Milk is tested for purity and hygiene.</p>
        </div>

        <div className="p-6 bg-white border rounded-xl hover:shadow-xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-xl font-semibold mb-2">Local Farm Pickup</h3>
          <p>Visit our farm to collect fresh milk directly from the source.</p>
        </div>

      </div>
    </section>
  );
};

export default WhyTrust;