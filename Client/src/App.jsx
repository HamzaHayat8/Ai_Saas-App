import { Route, Routes } from "react-router-dom";
import { useClerk, useAuth } from "@clerk/clerk-react";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard/Dashboard";
import Article from "./pages/Dashboard/Article";
import Blog_Titles from "./pages/Dashboard/Blog_Titles";
import Generate_Images from "./pages/Dashboard/Generate_Images";
import Background_Removal from "./pages/Dashboard/Background_Removal";
import Remove_Object from "./pages/Dashboard/Remove_Object";
import Review_Resume from "./pages/Dashboard/Review_Resume";
import Community from "./pages/Dashboard/Community";
import { useEffect } from "react";

function App() {
  // console.log("eeee", useUser);
  const { user, openSignIn } = useClerk();
  const { getToken } = useAuth();

  // useEffect(() => {
  //   getToken().then((token) => console.log("token", token));
  // });

  useEffect(() => {
    if (!user) {
      openSignIn();
    }
  }, [user, openSignIn]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        {user && (
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/article" element={<Article />} />
            <Route path="/blog" element={<Blog_Titles />} />
            <Route path="/generateImg" element={<Generate_Images />} />
            <Route path="/bgRemoval" element={<Background_Removal />} />
            <Route path="/removeObject" element={<Remove_Object />} />
            <Route path="/reviewResume" element={<Review_Resume />} />
            <Route path="/community" element={<Community />} />
          </Route>
        )}
      </Routes>
    </>
  );
}

export default App;
