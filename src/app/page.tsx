"use client"
import Image from "next/image";
import HomePage from "./Component/HomePage";
import BlogPage from "./Component/BlogPage";
import CreateBlog from "./Component/CreateBlog";
import Blog from "./Component/Blog";
import { useState } from "react";

export default function Home() {

  const [page, setPage] = useState("home");
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Blog 1",
      content: "This is the content of the first blog post.",
      image: "/imgs/img1.jpg"
    },
    {
      id: 2,
      title: "Blog 2",
      content: "This is the content of the first blog post.",
      image: "/imgs/img2.jpg"
    },
    {
      id: 3,
      title: "Blog 3",
      content: "This is the content of the first blog post.",
      image: "/imgs/img3.jpg"
    },
  ]);
  const [current,setCurrent] = useState(blogs[0])

  const switchPage = () => {
    switch(page){
      case "home":
        return <HomePage setPage={setPage} />
      case "blog":
        return <BlogPage setPage={setPage} setCurrent={setCurrent} blogs={blogs} />
      case "create":
        return <CreateBlog setPage={setPage} setBlogs={setBlogs} />
      case "view":
        return <Blog setPage={setPage} blob={current}/>
    }
  }

  return (
    <div className="">
      {switchPage()}
    </div>
    );
  }

