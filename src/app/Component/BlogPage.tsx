type Blog = {
    id: number;
    title: string;
    content: string;
    image: string;
};

type BlogPageProps = {
  setPage: React.Dispatch<React.SetStateAction<string>>;
  setCurrent: React.Dispatch<React.SetStateAction<Blog>>;
  blogs: Blog[]
};

export default function BlogPage({setPage,setCurrent,blogs}: BlogPageProps) {
    return (
      <div className="">
        <header className="flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold" onClick={() => setPage("home")}>About tek</h1>
        <nav className="flex gap-4">
          <button onClick={() => setPage("blog")}>Blog</button>
          <button onClick={() => setPage("create")}>Create</button>
        </nav>
      </header>
      
      <div className="flex flex-col items-center gap-5 m-9 min-h-lvh">
        {blogs.map((blog) => (
          <div key={blog.id} className="flex min-w-2xl gap-3 p-4 border rounded-xl " onClick={()=>{
            setCurrent(blog)
            setPage("view")
          }}>
            <img className="w-28 h-28" src={blog.image} alt={blog.title} />
            <div>
                <h2>{blog.title}</h2>
                <p>{blog.content}</p>                
            </div>
          </div>
        ))}
      </div>
      
      <footer className="text-center py-4 bg-gray-900 border-t">
        <p className="text-sm text-gray-200">footer</p>
      </footer>
      </div>
    );
  }
  