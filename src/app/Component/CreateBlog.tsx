"use client";

import { useState } from "react";

type Blog = {
  id: number;
  title: string;
  content: string;
  image: string;
};

type CreateBlogProps = {
  setPage: React.Dispatch<React.SetStateAction<string>>;
  setBlogs: React.Dispatch<React.SetStateAction<Blog[]>>;
};

export default function CreateBlog({ setPage, setBlogs }: CreateBlogProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newBlog: Blog = {
      id: Date.now(),
      title,
      content,
      image,
    };

    setBlogs((prev) => [...prev, newBlog]);

    // Optionally reset the form
    setTitle("");
    setContent("");
    setImage("");

    // Go back to blog page
    setPage("blog");
  };

  return (
    <div>
      <header className="flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold" onClick={() => setPage("home")}>About tek</h1>
        <nav className="flex gap-4">
          <button onClick={() => setPage("blog")}>Blog</button>
          <button onClick={() => setPage("create")}>Create</button>
        </nav>
      </header>

      <main className="p-6 max-w-xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Create New Blog</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Blog Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            className="border p-2 rounded"
            rows={5}
          />
          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Create Blog
          </button>
        </form>
      </main>

      <footer className="text-center py-4 bg-gray-900 border-t">
        <p className="text-sm text-gray-200">footer</p>
      </footer>
    </div>
  );
}
