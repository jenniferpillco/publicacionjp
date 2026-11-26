import {BrowserRouter, Route, Routes,Link} from 'react-router-dom';
import './estilos.css';
function Pag0() {
    return(
        <div className="uno">
            <h1>esta es la pagina 0</h1>
        </div>
    );
}
function Pag1() {
    return(
        <div className="dos">
            <h1>esta es la pagina 1</h1>
        </div>
    );
}
function Pag2() {
    return(
        <div className="tres">
            <h1>ests es la pagina 2</h1>
        </div>
    );
}
function Principal() {
    return(
        <div>
            <h1>MENU PRINCIPAL</h1>
            <ul>
                <li><a href="/">opcion1</a></li>
                <li><a href="/pag1">opcion2</a></li>
                <li><a href="/pag2">opcion3</a></li>

                <li><Link to="/"></Link></li>
                <li><Link></Link></li>
                <li><Link></Link></li>
            </ul>
            <Routes>
                <Route path="/" element={<Pag0/>}></Route>
                <Route path="/pag1" element={<pag1/>}></Route>
                <Route path="/pag2" element={<Pag2/>}></Route>
            </Routes>    
        </div>
    );
}
export default Principal;