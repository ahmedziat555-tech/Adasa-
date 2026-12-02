import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { createBrowserRouter } from "react-router";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import data from "../src/assets/Posts/posts.json";
import { RouterProvider } from "react-router/dom";
import Layout from "./Components/Layout";
import NotFound from "./Pages/NotFound";
import About from "./Pages/About";
import PostDetails from "./Components/PostDetails";

export default function App() {
  const Router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Home /> },

        {
          path: "/blog",
          element: <Blog data={data} />,
        },
        {
          path: "/blog/:slug",
          element: <PostDetails posts={data.posts} />,
        },
        { path: "/about", element: <About /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={Router} />
    </>
  );
}
