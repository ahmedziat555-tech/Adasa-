import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import data from "../assets/Posts/posts.json";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <Navbar />
      <div className="pt-5">
        <Outlet />
      </div>
      <Footer siteInfo={data.siteInfo.social} />
    </>
  );
}
