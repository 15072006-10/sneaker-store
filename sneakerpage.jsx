import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SneakerPreorderStore() {
  const [form, setForm] = useState({ name: "", email: "", model: "", size: "" });

  const sneakers = [
    { name: "Nike Dunk Low Panda", price: "Pre‑Order" },
    { name: "Air Jordan 1 Retro High", price: "Pre‑Order" },
    { name: "Adidas Yeezy Boost 350", price: "Pre‑Order" },
    { name: "New Balance 550", price: "Pre‑Order" }
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Pre‑order request sent. We will contact you with price and delivery details.");
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">

      {/* HERO */}
      <section className="text-center py-16 px-6">
        <h1 className="text-5xl font-bold mb-4">Global Sneaker Supply</h1>
        <p className="max-w-xl mx-auto text-lg">
          Premium sneakers sourced from international suppliers. Reserve limited
          pairs before public release with our professional pre‑order system.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Button className="rounded-2xl text-lg">Browse Catalog</Button>
          <Button variant="outline" className="rounded-2xl text-lg">Pre‑Order</Button>
        </div>
      </section>

      {/* CATALOG */}
      <section className="grid md:grid-cols-4 gap-6 px-10 py-10">
        {sneakers.map((shoe, index) => (
          <Card key={index} className="rounded-2xl shadow-lg hover:scale-105 transition">
            <CardContent className="p-6 text-center">
              <div className="h-32 flex items-center justify-center text-gray-400">
                Sneaker Image
              </div>
              <h2 className="font-semibold text-lg mt-3">{shoe.name}</h2>
              <p className="text-sm text-gray-500">{shoe.price}</p>
              <Button className="mt-4 w-full rounded-xl">Request Pair</Button>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-white px-6">
        <h2 className="text-3xl font-bold text-center mb-10">How Pre‑Order Works</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto text-center">

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-2">1. Request</h3>
              <p>Choose a sneaker and submit your pre‑order request.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-2">2. Sourcing</h3>
              <p>We confirm availability with our international suppliers.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-2">3. Delivery</h3>
              <p>Your pair is shipped directly to you once secured.</p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* PREORDER FORM */}
      <section className="py-16 px-6 flex justify-center">
        <Card className="w-full max-w-md rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4 text-center">Pre‑Order Request</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              <input
                className="border p-2 rounded-xl"
                placeholder="Full Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                className="border p-2 rounded-xl"
                placeholder="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                className="border p-2 rounded-xl"
                placeholder="Sneaker Model"
                name="model"
                value={form.model}
                onChange={handleChange}
                required
              />

              <input
                className="border p-2 rounded-xl"
                placeholder="Size (US)"
                name="size"
                value={form.size}
                onChange={handleChange}
                required
              />

              <Button className="rounded-xl text-lg">Submit Request</Button>

            </form>
          </CardContent>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-sm text-gray-500">
        © 2026 Global Sneaker Supply — International Sneaker Pre‑Orders
      </footer>

    </div>
  );
}
