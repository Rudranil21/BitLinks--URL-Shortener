export default function About() {
  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-3xl bg-white rounded-2xl shadow-xl p-8 text-center">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">About BitLinks</h1>
        <p className="text-gray-600 leading-relaxed">
          BitLinks is a simple and powerful URL shortener that helps you convert long, cluttered
          links into clean, easy-to-share short URLs. Our goal is to make link sharing effortless,
          efficient, and elegant — whether you’re sharing on social media, in emails, or with friends.
        </p>
        <p className="text-gray-600 leading-relaxed mt-4">
          Built with Next.js, Tailwind CSS, and MongoDB, BitLinks delivers both performance and
          style, ensuring your links are reliable and fast every time.
        </p>
      </div>
    </main>
  );
}
