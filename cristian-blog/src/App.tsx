import {useEffect} from 'react';
import {Route, Routes, useLocation} from 'react-router-dom';
import Layout from './components/Layout';
import BlogPage from './pages/BlogPage';
import PostPage from './pages/PostPage';
import useDataBlogStore from './store/useDataBlogStore';

function App() {
  const setDataBlog = useDataBlogStore((s) => s.setDataBlog);
  const {pathname} = useLocation();

  useEffect(() => {
    setDataBlog();
  }, [setDataBlog]);

  // Start each page at the top, like a normal multi-page site.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<BlogPage />} />
        <Route path="/posts/:id" element={<PostPage />} />
        <Route path="*" element={<PostPage />} />
      </Route>
    </Routes>
  );
}

export default App;
