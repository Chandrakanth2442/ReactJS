import Header from "./Components/Header/Header.jsx";
import Examples from "./Components/Examples.jsx";
import CoreConcepts from "./Components/CoreConcepts/CoreConcepts.jsx";

function App() {
  return (
    <div>
      <>
        <Header />
        <main>
          <CoreConcepts />
          <Examples />
        </main>
      </>
    </div>
  );
}

export default App;
