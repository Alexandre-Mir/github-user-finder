import SearchBar from "./components/SearchBar";
import ThemeSwitch from "./components/ThemeSwitch";
import "./styles/app.css";
import UserCard from "./components/UserCard";

const App = () => {
  return (
    <main className="main-content">
      <div className="container">
        <ThemeSwitch />
        <SearchBar />
        <UserCard />
      </div>
    </main>
  );
};

export default App;
