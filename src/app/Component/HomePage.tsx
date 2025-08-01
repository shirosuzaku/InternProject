type HomePageProps = {
  setPage: React.Dispatch<React.SetStateAction<string>>;
};
export default function HomePage({setPage}: HomePageProps) {
  return (
    <div className="">
      <header className="flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold" onClick={() => setPage("home")}>About tek</h1>
        <nav className="flex gap-4">
          <button onClick={() => setPage("blog")}>Blog</button>
          <button onClick={() => setPage("create")}>Create</button>
        </nav>
      </header>
      
      <div className="flex flex-col items-center justify-center h-[80vh] px-4 text-center">
        <h2 className="text-3xl font-semibold mb-4">Welcome to About Tek</h2>
        <p className="text-lg max-w-xl text-gray-600 mb-6">
          Stay updated with the latest smartphones, gadgets, and tech news. Discover in-depth reviews, comparisons, and upcoming releases in the tech world.
        </p>
        <button
          onClick={() => setPage("blog")}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Explore Blog
        </button>
      </div>

      <footer className="text-center py-4 bg-gray-900 border-t">
      <p className="text-sm text-gray-200">footer</p>
      </footer>
    </div>
  );
}
