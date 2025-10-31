import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="grid grid-cols-1 md:grid-cols-2 h-[80vh] bg-orange-50 px-10 md:px-20 items-center">
        
        <div className="flex flex-col gap-6 max-w-lg">
          <h1 className="text-4xl font-bold text-gray-900 leading-snug">
            The easiest way to shorten your URLs with <span className="text-blue-600">BitLinks</span>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Turn long, messy links into short, memorable BitLinks — perfect for sharing on social media, emails, or anywhere else.
          </p>

          <div className="flex gap-4 mt-4">
            <Link href="/shorten"><button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition cursor-pointer">
              Get Started
            </button></Link>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition cursor-pointer">
              Learn More
            </button>
          </div>
        </div>
        
        <div className="flex justify-center mt-10 md:mt-0">
          <Image
            src="/hero-link.png"
            width={450}
            height={450}
            alt="Link shortening illustration"
            className="drop-shadow-md"
          />
        </div>
      </section>

      
      <section className="bg-white py-16 px-8 md:px-20">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold text-blue-600 mb-2">🔗 Shorten Instantly</h3>
            <p className="text-gray-600">
              Convert any long URL into a clean, short link in seconds.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-blue-600 mb-2">📊 Track Performance</h3>
            <p className="text-gray-600">
              Get insights on clicks, traffic sources, and user engagement.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-blue-600 mb-2">🎨 Customize Links</h3>
            <p className="text-gray-600">
              Create branded short URLs that fit your personal or business style.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
