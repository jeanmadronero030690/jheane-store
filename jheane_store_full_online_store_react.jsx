export default function JheaneStore() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-wide">jheane.store</h1>

        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#home" className="hover:text-stone-500">Home</a>
          <a href="#shop" className="hover:text-stone-500">Shop</a>
          <a href="#portfolio" className="hover:text-stone-500">Portfolio</a>
          <a href="#login" className="hover:text-stone-500">Login</a>
        </div>

        <div className="flex gap-3 items-center">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-2 rounded-xl bg-stone-200 outline-none text-sm"
          />
          <button className="bg-stone-800 text-white px-4 py-2 rounded-xl text-sm hover:bg-stone-700">
            Cart (0)
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="px-6 py-20 text-center flex flex-col items-center justify-center"
      >
        <div className="max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Cute & Aesthetic Online Store
          </h2>
          <p className="text-lg text-stone-600 mb-8">
            Discover trendy aesthetic products, curated collections, and a soft neutral shopping experience.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-stone-800 text-white px-6 py-3 rounded-2xl hover:bg-stone-700 transition-all">
              Shop Now
            </button>
            <button className="bg-white border border-stone-300 px-6 py-3 rounded-2xl hover:bg-stone-50 transition-all">
              View Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="shop" className="px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-3xl font-bold">Featured Products</h3>
          <button className="text-sm text-stone-500 hover:underline">View All</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              name: 'Aesthetic Tote Bag',
              price: '$24',
              image:
                'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
            },
            {
              name: 'Neutral Hoodie',
              price: '$39',
              image:
                'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
            },
            {
              name: 'Minimal Journal',
              price: '$18',
              image:
                'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop',
            },
            {
              name: 'Cute Desk Lamp',
              price: '$32',
              image:
                'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
            },
          ].map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h4 className="text-lg font-semibold">{product.name}</h4>
                <p className="text-stone-500 mb-4">{product.price}</p>

                <button className="w-full bg-stone-800 text-white py-2 rounded-xl hover:bg-stone-700">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="px-6 py-16 bg-white">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold mb-4">Portfolio Gallery</h3>
          <p className="text-stone-500">
            A curated collection of aesthetic product styling and brand visuals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
          ].map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Portfolio"
              className="rounded-3xl h-80 w-full object-cover shadow-md hover:scale-[1.02] transition-all"
            />
          ))}
        </div>
      </section>

      {/* Login / Signup */}
      <section id="login" className="px-6 py-20 flex justify-center">
        <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-md">
          <h3 className="text-3xl font-bold mb-6 text-center">Login</h3>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl bg-stone-100 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-stone-100 outline-none"
            />

            <button className="w-full bg-stone-800 text-white py-3 rounded-xl hover:bg-stone-700">
              Sign In
            </button>

            <p className="text-center text-sm text-stone-500">
              Don’t have an account? <span className="underline cursor-pointer">Sign Up</span>
            </p>
          </div>
        </div>
      </section>

      {/* Admin Dashboard Preview */}
      <section className="px-6 py-16 bg-stone-200">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold mb-10">Admin Dashboard</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-3xl shadow-md">
              <h4 className="text-stone-500 mb-2">Total Orders</h4>
              <p className="text-4xl font-bold">120</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-md">
              <h4 className="text-stone-500 mb-2">Revenue</h4>
              <p className="text-4xl font-bold">$8,420</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-md">
              <h4 className="text-stone-500 mb-2">Products</h4>
              <p className="text-4xl font-bold">48</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="py-3">Order</th>
                  <th className="py-3">Customer</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Amount</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="py-4">#1001</td>
                  <td className="py-4">Sophia</td>
                  <td className="py-4">Completed</td>
                  <td className="py-4">$120</td>
                </tr>

                <tr className="border-b border-stone-100">
                  <td className="py-4">#1002</td>
                  <td className="py-4">Olivia</td>
                  <td className="py-4">Pending</td>
                  <td className="py-4">$80</td>
                </tr>

                <tr>
                  <td className="py-4">#1003</td>
                  <td className="py-4">Emma</td>
                  <td className="py-4">Shipped</td>
                  <td className="py-4">$56</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white px-6 py-8 text-center text-stone-500 text-sm">
        © 2026 jheane.store — Designed with a cute aesthetic style.
      </footer>
    </div>
  )
}
