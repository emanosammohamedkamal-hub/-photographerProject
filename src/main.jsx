 
import { createRoot } from 'react-dom/client';
import App from './App';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
import '../node_modules/@fortawesome/fontawesome-free/css/all.min.css'
import'../src/index.css'
 createRoot(document.querySelector("#root")).render(<App/>)