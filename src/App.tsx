import Navigation from './components/Navbar';
import About from './components/About';
import Resume from './components/Resume';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="main-wrapper">
      <Navigation />
      <About />
      <Resume />
    </div>
  );
}

export default App;