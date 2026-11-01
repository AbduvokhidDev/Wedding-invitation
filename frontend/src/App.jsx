import Countdown from "./components/Countdown";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import InvitationMessage from "./components/InvitationMessage";
import WeddingDetails from "./components/WeddingDetails";

function App() {
  return (
    <main>
      <Hero />
      <Countdown />
      <WeddingDetails />
      <InvitationMessage />
      <Footer />
    </main>
  );
}

export default App;
