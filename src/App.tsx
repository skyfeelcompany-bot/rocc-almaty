/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Live from "./pages/Live";
import Ministries from "./pages/Ministries";
import Announcements from "./pages/Announcements";
import Contacts from "./pages/Contacts";
import Admin from "./pages/Admin";
import "./i18n";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/live" element={<Live />} />
            <Route path="/ministries" element={<Ministries />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
