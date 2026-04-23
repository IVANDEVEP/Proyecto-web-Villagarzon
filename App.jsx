import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Home from './pages/Home'
import Transparencia from './pages/Transparencia'
import AtencionCiudadania from "./pages/AtencionCiudadania";
import Tramites from "./pages/Tramites";
import TramiteDetalle from "./components/TramiteDetalle";
import Normatividad from './pages/Normatividad';
import NormaDetalle from "./pages/NormaDetalle";

import AdminLogin from "./pages/AdminLogin";
import AdminTramites from './pages/AdminTramites';
import AdminDashboard from "./pages/AdminDashboard";
import AdminModulePage from "./pages/AdminModulePage";
import SectionLayout from "./pages/section/SectionLayout";
import SectionCategory from "./pages/section/SectionCategory";
import SectionDetail from "./pages/section/SectionDetail";

import SiteLayout from "./layouts/SiteLayout";

import PQRSWizard from "./pages/PQRS/PQRSWizard";


import AdminPQRS from './pages/AdminPQRS';
import PQRSDetail from './pages/PQRSDetail';


import DashboardLayoutu from "./dashboard/layoutu/Dashboardlayoutuu";
import DashboardIndex from  "./dashboard/pages/DashboardIndex";
import PqrdsIdentificacion from "./dashboard/pages/PqrdsIdentificacion";
import PqrdsAnonima from "./dashboard/pages/PqrdsAnonima";
import Tramitess from "./dashboard/pages/Tramites";
import Secretarias from "./dashboard/pages/Secretarias";
import Funcionarios from "./dashboard/pages/Funcionarios";
import Recaudo from "./dashboard/pages/Recaudo";
import Soporte from "./dashboard/pages/Soporte";
import ArchivosPlanos from "./dashboard/pages/ArchivosPlanos";

function App() {
  return (
    <BrowserRouter>
      <Routes>


        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/transparencia" element={<Transparencia />} />
          <Route path="/atencion-ciudadania" element={<AtencionCiudadania />} />
          <Route path="/tramites" element={<Tramites />} />
          <Route path="/tramites/:id" element={<TramiteDetalle />} />
          <Route path="/normatividad" element={<Normatividad />} />
          <Route path="/normatividad/:id" element={<NormaDetalle />} />


          <Route path="/pqrs" element={<PQRSWizard />} />


          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/tramites" element={<AdminTramites />} />


          <Route path="/admin/pqrs" element={<AdminPQRS />} />
          <Route path="/admin/pqrs/:id" element={<PQRSDetail />} />

          <Route path="/admin/module/:moduleKey" element={<AdminModulePage />} />
          <Route path="/admin/normas" element={<Navigate to="/admin/module/normas" replace />} />
          <Route path="/admin/info-interes" element={<Navigate to="/admin/module/info-interes" replace />} />
          <Route path="/admin/contratacion" element={<Navigate to="/admin/module/contratacion" replace />} />
          <Route path="/admin/login" element={<Navigate to="/admin" replace />} />


          <Route path="/inicio/:sectionKey" element={<SectionLayout />}>
            <Route path=":categorySlug" element={<SectionCategory />} />
            <Route path=":categorySlug/:id" element={<SectionDetail />} />
          </Route>
        </Route>


        <Route path="/dashboard" element={<DashboardLayoutu />}>j
          <Route index element={<DashboardIndex />} />
          <Route path="pqrds-identificacion" element={<PqrdsIdentificacion />} />
          <Route path="pqrds-anonima" element={<PqrdsAnonima />} />
          <Route path="tramites" element={<Tramitess />} />
          <Route path="secretarias" element={<Secretarias />} />
          <Route path="funcionarios" element={<Funcionarios />} />
          <Route path="recaudo" element={<Recaudo />} />
          <Route path="soporte" element={<Soporte />} />
          <Route path="archivos-planos" element={<ArchivosPlanos />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
