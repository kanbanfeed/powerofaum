import Layout from "../../components/Layout";

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "The Meaning of Aum: Journey Into Inner Stillness",
      excerpt:
        "Aum is more than a sound — it is the vibration of the universe. Learn how chanting Aum aligns your mind, body, and soul.",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 2,
      title: "5 Daily Mindfulness Practices for Beginners",
      excerpt:
        "Simple yet powerful practices you can add to your everyday routine to improve calmness and focus.",
      image:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 3,
      title: "Breathwork Techniques to Reduce Stress Instantly",
      excerpt:
        "Breathing is the bridge between the body and mind. These ancient breathwork exercises help restore inner balance.",
      image:
        "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=800&q=60",
    },
  ];

  return (
    <Layout>
      <main className="min-h-screen bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Page Title */}
          <h1 className="text-4xl font-bold text-green-700 text-center mb-4">
            PowerOfAum Blog
          </h1>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Explore articles on spirituality, mindfulness, meditation, and
            personal growth. New content will be fetched from the Crowbar
            backend soon.
          </p>

          {/* Blog Grid */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
              >
                {/* Image */}
                <div className="h-52 w-full bg-gray-200 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-green-700 mb-3">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>

                  <button className="text-green-600 font-semibold hover:text-green-800 transition">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
