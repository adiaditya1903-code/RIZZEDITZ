import { MotionConfig } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen />
      <CustomCursor />
      <Home />
    </MotionConfig>
  );
}
