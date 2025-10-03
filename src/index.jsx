import { Container } from "@mui/material";
import Navbar from "./Components/Navegation/Navbar";
import ReactDOM from "react-dom/client";
import Home from "./pages/Home";
import Empleados from "./pages/Empleados";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MenuIcon from '@mui/icons-material/Menu';
import Groups2Icon from '@mui/icons-material/Groups2';
import AccessibleForwardIcon from '@mui/icons-material/AccessibleForward';


const navArrayLinks =[
        {title: 'Inicio', path: '/', icon: <MenuIcon />},
        {title: 'Empleados', path: '/empleados', icon: <Groups2Icon />},
        {title: 'XD', path: '#XD', icon: <AccessibleForwardIcon />},
    ]

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

export default function App() {
    return (
        <>
        <BrowserRouter>
            <Navbar navArrayLinks={navArrayLinks}/>
            <Container sx={{ mt: 5 }}>
                    <Routes>
                         <Route path="/" element={<Home />} />
                         <Route path="/empleados" element={<Empleados />} />
                    </Routes>
            </Container>
        </BrowserRouter>
        </>

    );
}