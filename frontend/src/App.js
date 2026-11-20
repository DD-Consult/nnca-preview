import "@/App.css";
import { Header, Hero, Pains, Capabilities, HowWeWork, Engagement, Sectors, Footer } from "@/components/Sections";
import { Faq, Contact } from "@/components/Contact";

function App() {
  return (
    <div className="App font-body">
      <Header />
      <main>
        <Hero />
        <Pains />
        <Capabilities />
        <HowWeWork />
        <Engagement />
        <Sectors />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
