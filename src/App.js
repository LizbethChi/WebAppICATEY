import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Buttoncardbar from "./components/Buttoncardbar";
import GruposCrud from './pages/GruposCrud';
import GrupoCreate from "./pages/GrupoCreate";
import CursoCrud from "./pages/CursosCrud";
import GrupoEdit from "./pages/Grupoupdate";

const App = () => {
  return (
    <div className="app">
      <div className="main-content">
        <BrowserRouter>
        <Sidebar/>
          <Routes>
            <Route path="/" Component={Buttoncardbar} />
            <Route path="/Grupo" Component={GruposCrud} />
            <Route path="/Grupo/Create" Component={GrupoCreate}/>
            <Route path="/Grupo/Edit/:id" Component={GrupoEdit}/>
            <Route path = "/Curso" Component={CursoCrud}/>
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  );
};

export default App;
