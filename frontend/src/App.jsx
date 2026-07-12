import Header from "./components/Header";
import InteractionForm from "./components/InteractionForm";
import ChatPanel from "./components/ChatPanel";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />

      <main className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Left Panel */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
            <InteractionForm />
          </div>

          {/* Right Panel */}
          <div className="bg-white rounded-2xl shadow-sm p-5 h-[760px]">
            <ChatPanel />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;