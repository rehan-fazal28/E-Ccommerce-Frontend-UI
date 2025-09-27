import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './page/HomePage';
import NaveBar from './componenet/NaveBar';
import Footer from './componenet/Footer';
import Login from './page/Login';
import Registor from './page/Registor';
import CaertItem from './page/CaertItem';
import Addminpanel from './addmin/Addminpanel.jsx';
import AdminProducs from './addmin/AdminProducrt.jsx';
import Addproducts from './addmin/Addproducts.jsx';
import EditProduct from './addmin/EditProduct.jsx';
import Page from './page/Page.jsx';
import AdminQuery from './addmin/AdminQuery.jsx';

const App = () => {
  return (
    <BrowserRouter>
    < NaveBar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
         <Route path="/login" element={<Login/>} />
           <Route path="/register" element={<Registor/>} />
            <Route path="/cart" element={<CaertItem/>} />
             <Route path="/admin" element={<Addminpanel/>} />
              <Route path="/adminproduct" element={<AdminProducs/>} />
          
           <Route path="/addproduct" element={<Addproducts/>} />
           <Route path='/edit' element={<EditProduct/>}/>
           <Route path='/contact'element={<Page/>}/>
           <Route path='/manage'element={<AdminQuery/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
};

export default App;
