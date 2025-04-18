import Navbar from "./Navbar"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <>
      <Navbar />

      <div
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('/vecteezy_ai-generated-real-estate-advertisment-background-with-copy_36725215.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <div className="max-w-4xl mx-auto animate-fade-in">
            {/* Enhanced typography */}
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
              Find Your <span className="text-green-400">Dream Home</span>
            </h1>

            <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-gray-200">
              Buy, Sell or Rent properties in your desired location with great pricing.
            </p>


            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/register"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg"
              >
                Get Started
              </Link>
              {/* <Link
                to="/login"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg"
              >
                Sign In
              </Link> */}
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center space-x-4">
          <div className="w-3 h-3 rounded-full bg-white animate-pulse"></div>
          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse delay-100"></div>
          <div className="w-3 h-3 rounded-full bg-white animate-pulse delay-200"></div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Wide Range of Properties",
                description: "Explore thousands of properties that match your preferences and budget.",
              },
              {
                title: "Expert Agents",
                description: "Our professional agents will guide you through every step of your journey.",
              },
              {
                title: "Secure Transactions",
                description: "Rest easy knowing your transactions are secure and transparent.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Simple Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold mb-4">Real Estate Point</h3>
          <p className="mb-4">Your trusted partner in finding the perfect property</p>
          <p>&copy; {new Date().getFullYear()} Real Estate Point. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

