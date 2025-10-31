export default function Contact() {
  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-4 text-center">Contact Us</h1>
        <p className="text-gray-600 text-center mb-6">
          Have a question, suggestion, or just want to say hello?  
          We’d love to hear from you!
        </p>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold py-2 rounded-lg hover:scale-[1.03] transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
