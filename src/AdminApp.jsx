import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 15000 } },
});

// Loaded only for /vc-portal. Keeping the admin app in its own chunk means the
// public marketing site never ships the dashboard, axios client, or auth code.
export default function AdminApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <App />
        <Toaster position="bottom-right" toastOptions={{ style: { fontSize: "14px" } }} />
      </AuthProvider>
    </QueryClientProvider>
  );
}
