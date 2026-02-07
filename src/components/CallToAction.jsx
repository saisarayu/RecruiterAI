export default function CallToAction() {
  return (
    <section className="w-full bg-black py-24 flex justify-center">
      <div className="text-center max-w-2xl">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-white leading-tight">
          Ready to <span className="text-[#9F7AEA]">Hire Better, Faster?</span>
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-gray-300 text-base">
          Join 500+ companies hiring smarter with AI
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            className="
              bg-[#3B82F6]
              text-white
              px-6
              py-3
              rounded-lg
              font-semibold
              flex
              items-center
              gap-2
              hover:bg-blue-600
              transition
            "
          >
            Start Free Trial
            <span>▼</span>
          </button>

          <button
            className="
              border
              border-gray-600
              text-white
              px-6
              py-3
              rounded-lg
              hover:border-gray-400
              transition
            "
          >
            Schedule Demo
          </button>
        </div>

        {/* Small features */}
        <div className="mt-6 flex justify-center gap-8 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">•</span>
            No credit card required
          </div>

          <div className="flex items-center gap-2">
            <span className="text-gray-500">•</span>
            Set up in minutes
          </div>
        </div>

      </div>
    </section>
  );
}
