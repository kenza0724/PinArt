import { Route, Routes } from "react-router";
import AppLayout from "@/components/layout/AppLayout";
import ExplorePage from "@/pages/ExplorePage";
import GalleriesPage from "@/pages/GalleriesPage";
import HomePage from "@/pages/HomePage";
import UploadPage from "@/pages/UploadPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ArtworkDetailPage from "@/pages/ArtworkDetailPage";
import GalleryDetailPage from "@/pages/GalleryDetailPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "@/pages/ProfilePage";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

function App() {


  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="galleries" element={<GalleriesPage />} />
        <Route path="artworks/:artworkId" element={<ArtworkDetailPage />} />
        <Route path="galleries/:galleryId" element={<GalleryDetailPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="upload" element={<UploadPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
