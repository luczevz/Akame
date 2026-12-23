import { createRoot } from 'react-dom/client';
import AkameApp from './AkameApp';

const root = document.getElementById('app');

if (root) {
    createRoot(root).render(<AkameApp />);
}
