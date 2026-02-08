export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col justify-center items-center py-32 px-16">
        <div className="max-w-72 md:max-w-3xl md:min-w-md bg-white px-6 md:px-16 py-8 md:py-12 rounded-md drop-shadow-md shadow-black/40">
          <h1 className="font-bold text-xl md:text-2xl">
            Internal Tools Access
          </h1>

          <form className="flex flex-col gap-4 my-6">
            <input
              type="email"
              placeholder="Enter your business email"
              className="rounded-md border border-gray-400 px-4 py-2 text-sm md:text-base"
            />
            <textarea
              placeholder="Why do you need access?"
              className="rounded-md border border-gray-400 px-4 py-2 text-sm md:text-base"
            ></textarea>
            <button className="bg-black rounded-md py-2 cursor-pointer text-white text-sm md:text-base">
              Request Access Token
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
