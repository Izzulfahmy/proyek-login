import LoginPage from './pages/LoginPage';
import { Toaster } from "@/components/ui/toaster"; // Import Toaster untuk notifikasi

function App() {
  return (
    <>
      <LoginPage />
      <Toaster />
    </>
  );
}

export default App;