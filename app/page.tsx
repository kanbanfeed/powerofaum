import Layout from '../components/Layout';
import Link from 'next/link';

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-green-800 leading-tight">
            Welcome to <span className="text-green-600">PowerOfAum</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover your inner peace and spiritual growth through ancient wisdom and modern practices. 
            Your journey to mindfulness starts here.
          </p>
          <p className="text-lg text-gray-600 mb-12">
            A unified experience powered by <span className="font-semibold">Crowbar Ventures</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/courses" 
              className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition duration-300 text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              Explore Courses
            </Link>
            <Link 
              href="/checkout" 
              className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg hover:bg-green-600 hover:text-white transition duration-300 text-lg font-semibold"
            >
              Go to Checkout
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose PowerOfAum?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🧘‍♀️',
                title: 'Expert Guidance',
                description: 'Learn from experienced meditation masters and spiritual guides with decades of practice.'
              },
              {
                icon: '📚',
                title: 'Structured Learning',
                description: 'Step-by-step courses designed to take you from beginner to advanced practitioner.'
              },
              {
                icon: '🌍',
                title: 'Global Community',
                description: 'Connect with like-minded seekers from around the world on your spiritual journey.'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-b from-green-50 to-transparent rounded-2xl shadow-md hover:shadow-lg transition duration-300">
                <h3 className="text-xl font-semibold mb-3 text-green-700">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}