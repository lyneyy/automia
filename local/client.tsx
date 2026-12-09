import {createRoot} from 'react-dom/client';
import Workspace from '../app/workspace';
createRoot(document.getElementById('root')!).render(<Workspace signedIn={true} localMode={true}/>);
