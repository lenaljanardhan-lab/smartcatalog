import React from 'react';
import { Download, Phone, Mail, MapPin, CheckCircle, Shield, Settings, Activity } from 'lucide-react';
import { generatePdf } from '../utils/generatePdf';

const Catalog: React.FC = () => {
  const handleDownload = () => {
    generatePdf();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-slate-900 text-white py-6 px-4 shadow-lg">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">SMART FLUID HYDRAULIC TRADING LLC</h1>
            <p className="text-slate-400 text-sm mt-1">Industrial Hydraulic Solutions</p>
          </div>
          <button
            onClick={handleDownload}
            className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
          >
            <Download size={18} />
            Download PDF Catalog
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Quick Connect Couplers
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            High-performance fittings designed for rapid line changes without tools or fluid loss.
            Eliminate the need to close valves, purge gases, or bleed systems.
          </p>
          <div className="flex justify-center sm:hidden">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md w-full justify-center"
            >
              <Download size={20} />
              Download PDF Catalog
            </button>
          </div>
        </section>

        {/* Product Types Table */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <Settings className="text-blue-600" />
              Available Types
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-sm uppercase tracking-wider font-semibold">
                  <th className="p-4 border-b border-slate-200">Type</th>
                  <th className="p-4 border-b border-slate-200">Material</th>
                  <th className="p-4 border-b border-slate-200">Pressure Rating</th>
                  <th className="p-4 border-b border-slate-200">Applications</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-900">Steel Couplers</td>
                  <td className="p-4 text-slate-600">Carbon Steel</td>
                  <td className="p-4 text-slate-600">Standard / High Pressure</td>
                  <td className="p-4 text-slate-600">Hydraulic Systems</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-900">Stainless Steel Couplers</td>
                  <td className="p-4 text-slate-600">SS 304 / SS 316</td>
                  <td className="p-4 text-slate-600">Corrosion Resistant</td>
                  <td className="p-4 text-slate-600">Marine & Oil & Gas</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-900">Brass Couplers</td>
                  <td className="p-4 text-slate-600">Brass Alloy</td>
                  <td className="p-4 text-slate-600">Medium Pressure</td>
                  <td className="p-4 text-slate-600">Industrial Equipment</td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-900">High-Pressure Series</td>
                  <td className="p-4 text-slate-600">Alloy Steel</td>
                  <td className="p-4 text-slate-600">Up to 20,000 PSI</td>
                  <td className="p-4 text-slate-600">Heavy Industrial & Rig Systems</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Features */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Shield className="text-blue-600" />
              Key Features
            </h3>
            <ul className="space-y-4">
              {[
                "Tool-free connection & disconnection",
                "No fluid loss during operation",
                "Leak-proof sealing design",
                "High-pressure rated options available",
                "Available with dust caps & plugs",
                "Suitable for Oil & Gas, Marine, Construction & Industrial sectors"
              ].map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-green-500 mt-1 shrink-0" size={20} />
                  <span className="text-slate-700 font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Activity className="text-blue-400" />
              Why Choose Us?
            </h3>
            <p className="text-slate-300 leading-relaxed mb-6">
              Smart Fluid Hydraulic Trading LLC provides top-tier hydraulic solutions tailored for demanding environments. 
              Our quick connect couplers ensure operational efficiency, safety, and reliability across all major industries.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-auto">
              <div className="bg-slate-800 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-400">24/7</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Support</div>
              </div>
              <div className="bg-slate-800 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-400">100%</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Quality</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center md:text-left">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Contact Information</h3>
              <p className="text-slate-600 mb-6">
                Get in touch with our team for quotes, technical specifications, and orders.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start gap-3 text-slate-700">
                  <MapPin className="text-blue-600 shrink-0" />
                  <span>Dubai, United Arab Emirates</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3 text-slate-700">
                  <Mail className="text-blue-600 shrink-0" />
                  <a href="mailto:smartfluidhydraulic@gmail.com" className="hover:text-blue-600 transition-colors">
                    smartfluidhydraulic@gmail.com
                  </a>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3 text-slate-700">
                  <Phone className="text-blue-600 shrink-0" />
                  <span>+971 50 372 3699 | +971 55 805 7163</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 flex flex-col items-center justify-center h-full">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Mail className="text-blue-600 w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Need a Custom Quote?</h4>
              <p className="text-slate-500 text-sm text-center mb-4">
                Send us your requirements and we'll get back to you within 24 hours.
              </p>
              <a 
                href="mailto:smartfluidhydraulic@gmail.com"
                className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2 rounded-lg font-medium transition-colors w-full text-center"
              >
                Email Us Now
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Smart Fluid Hydraulic Trading LLC. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Catalog;
