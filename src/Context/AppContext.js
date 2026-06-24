import { createContext, useCallback, useState } from "react";
import { baseUrl } from "../baseUrl";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

export default function AppContextProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const navigate = useNavigate();

  // Fetch Blog Data
  const fetchBlogPosts = useCallback(async (page = 1, tag = null, category) => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page) });

    if (tag) {
      params.set("tag", tag);
    }
    if (category) {
      params.set("category", category);
    }

    const url = `${baseUrl}?${params.toString()}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      if (!data.posts || data.posts.length === 0)
        throw new Error("Something Went Wrong");
      setPage(data.page);
      setPosts(data.posts);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.log("Error in Fetching BlogPosts", error);
      setPage(1);
      setPosts([]);
      setTotalPages(null);
    }
    setLoading(false);
  }, []);

  // Handle When Next and Previous button are clicked
  const handlerPageChange = useCallback((page) => {
    navigate({ search: `?page=${page}` });
    setPage(page);
  }, [navigate]);

  const value = {
    posts,
    setPosts,
    loading,
    setLoading,
    page,
    setPage,
    totalPages,
    setTotalPages,
    fetchBlogPosts,
    handlerPageChange,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
