import { AppProvider } from './utils/AppProvider';
import Router from './routes/Router';
import './App.css';

const App = () => {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
};

export default App;