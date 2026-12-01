import React from 'react'
import { FiBriefcase as Building2 } from 'react-icons/fi'

function Footer() {
  return (

              <footer className="bg-slate-900 text-slate-400 text-xs pt-12 pb-6 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    
                    {/* Col 1: Brand Info */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-white font-black text-base">
                        <Building2 className="w-5 h-5 text-emerald-400" />
                        <span>महुली लघुवित्त</span>
                      </div>
                      <p className="text-slate-400 leading-relaxed text-xs">
                        A national-level 'D' class financial institution dedicated to sustainable micro-financial solutions across rural and semi-urban Nepal.
                      </p>
                      <p className="text-[11px] text-emerald-400 font-semibold">Licensed by Nepal Rastra Bank</p>
                    </div>
        
                    {/* Col 2: Quick Links */}
                    <div>
                      <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">Quick Links</h4>
                      <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Microfinance Products</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Branch Locations</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Download Reports & Forms</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Career Opportunities</a></li>
                      </ul>
                    </div>
        
                    {/* Col 3: Governance */}
                    <div>
                      <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">Governance</h4>
                      <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white transition-colors">Board of Directors</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Management Team</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Grievance Redressal</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Right to Information (RTI)</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Citizen Charter</a></li>
                      </ul>
                    </div>
        
                    {/* Col 4: Contact Head Office */}
                    <div>
                      <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">Head Office</h4>
                      <p className="text-slate-300 font-medium mb-1">Agnisair Krishna Savaran-6, Mahuli, Saptari</p>
                      <p className="mb-1">Phone: +977 051-411005</p>
                      <p className="mb-3">Email: info@mahulimf.com.np</p>
                      <div className="pt-2 border-t border-slate-800">
                        <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2.5 py-1 rounded">
                          Sunday - Friday: 10:00 AM - 5:00 PM
                        </span>
                      </div>
                    </div>
        
                  </div>
        
                  <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-slate-500 text-[11px] gap-2">
                    <p>© {new Date().getFullYear()} Mahuli Laghubitta Bittiya Sanstha Ltd. All Rights Reserved.</p>
                    <p>Designed with Modern Responsive Microfinance UI</p>
                  </div>
        
                </div>
              </footer>
  )
}

export default Footer
