import { useEffect } from 'react';
import ExactPortfolio from './components/ExactPortfolio';

export default function App() {
  useEffect(() => {
    document.title = 'Tanmay Mhatre — Full Stack Developer';
  }, []);

  return <ExactPortfolio />;
}
