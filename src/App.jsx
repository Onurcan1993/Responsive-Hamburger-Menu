import Footer from "./Footer";
import Header from "./Header";
import Section from "./Section";

function App() {
  return (
    <div className="flex justify-center p-10">
      <div className="flex flex-col w-4/5">
        <div>
          <Header />
          <Section />
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
