type BlogPageProps = {
    setPage: React.Dispatch<React.SetStateAction<string>>;
    blob: {
        id: number;
        title: string;
        content: string;
        image: string;
    }
  };
  export default function BlogPage({setPage, blob}: BlogPageProps) {
      return (
        <div className="">
          <header className="flex justify-between items-center p-4" >
          <h1 className="text-2xl font-bold"onClick={() => setPage("home")}>About tek</h1>
          <nav className="flex gap-4">
            <button onClick={() => setPage("blog")}>Blog</button>
            <button onClick={() => setPage("create")}>Create</button>
          </nav>
        </header>
        
        <div>
            <img className="m-10 w-80 h-80 object-contain" src={blob.image} alt={blob.title} />
            <h2 className="m-10 text-4xl" >{blob.title}</h2>
            <p className="m-10 text-1xl">{blob.content}</p>                
        </div>
    
        <footer className="text-center py-4 bg-gray-900 border-t">
          <p className="text-sm text-gray-200">footer</p>
        </footer>
        </div>
      );
    }
    