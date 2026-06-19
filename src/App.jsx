import {
  createContext,
  useContext,
  useState
} from "react";
 
// Create Context
const ThemeContext = createContext();
 
// Child Component
function Content() {
 
  const { theme } = useContext(ThemeContext);
 
  return (
<div>
<h2>Theme Switcher</h2>
<p>Current Theme: {theme}</p>
</div>
  );
}
 
// Main Component
function App() {
 
  const [theme, setTheme] =
    useState("Light Mode");
 
  const toggleTheme = () => {
    setTheme(
      theme === "Light Mode"
        ? "Dark Mode"
        : "Light Mode"
    );
  };
 
  return (
<ThemeContext.Provider
      value={{ theme }}
>
 
      <div
        style={{
          textAlign: "center",
          padding: "20px"
        }}
>
 
        <Content />
 
        <button
          onClick={toggleTheme}
>
          Toggle Theme
</button>
 
      </div>
 
    </ThemeContext.Provider>
  );
}
 
export default App;