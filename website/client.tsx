import {createRoot} from 'react-dom/client';
import Workspace from '../app/workspace';
import {configureClientMode} from '../lib/client-api';
configureClientMode('browser');
createRoot(document.getElementById('root')!).render(<Workspace signedIn={true} runtimeMode="browser"/>);
