import Layout from "@/components/Layout";

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      title: "Foundations of Personal Growth",
      description:
        "A beginner-friendly introduction to improving mindset, discipline, and self-awareness.",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 2,
      title: "Mastering Focus & Productivity",
      description:
        "Learn proven frameworks and techniques to increase concentration and reduce distractions.",
      image:
        "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 3,
      title: "Leadership & Communication Essentials",
      description:
        "Improve your ability to influence, communicate clearly, and lead with confidence.",
      image:
        "https://images.unsplash.com/photo-158135491-9b6c62f2a4c8?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 4,
      title: "Building Emotional Intelligence (EQ)",
      description:
        "Develop emotional maturity, empathy, and stronger relationship management skills.",
      image:
        "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 5,
      title: "Mind–Body Balance Fundamentals",
      description:
        "Learn frameworks for maintaining mental clarity and physical well-being.",
      image:
        "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 6,
      title: "Transforming Habits for Success",
      description:
        "A structured system to build positive habits and eliminate negative patterns.",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=60",
    },
  ];

  return (
    <Layout>
      <main className="min-h-screen bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Page Title */}
          <h1 className="text-4xl font-bold text-green-700 text-center mb-4">
            Courses
          </h1>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Explore our structured learning modules. More courses will load dynamically from the Crowbar backend soon.
          </p>

          {/* GRID */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
              >
                {/* Image */}
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 text-left">
                  <h2 className="text-xl font-semibold text-green-700 mb-2">
                    {course.title}
                  </h2>
                  <p className="text-gray-600 mb-4">{course.description}</p>

                  <button className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-700 transition">
                    View Course →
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
