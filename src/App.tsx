import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import { ScrollRestoration } from './components/common/ScrollRestoration';
import { PixelPageViews } from './components/common/PixelPageViews';
import { GaPageViews } from './components/common/GaPageViews';
import { ClarityRecorder } from './components/common/ClarityRecorder';
import { RouteMeta } from './components/common/RouteMeta';

function App() {
  return (
    <BrowserRouter>
      <ScrollRestoration />
      <PixelPageViews />
      <GaPageViews />
      <ClarityRecorder />
      <RouteMeta />
      <div className="min-h-screen bg-white font-sans">
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;
