import { AuthProvider } from "./context/AuthContext";
import { SearchHistoryProvider } from "./context/SearchHistoryContext";
import Layout from "./components/Layout";

function App() {
  return (
    <AuthProvider>
      <SearchHistoryProvider>
        <Layout />
      </SearchHistoryProvider>
    </AuthProvider>
  );
}

export default App;
