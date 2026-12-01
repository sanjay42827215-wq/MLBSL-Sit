import React, { useState } from 'react';


const branchesData = [
  { name: "Mahuli Branch", location: "Agnisair Krishana Sawaran Rural Municipality-6, Mahuli, Saptari", phone: "031-411009", email: "info.mahuli@mslbsl.com.np", manager: "Mr. Dilip Kumar Chaudhary", mobile: "9765738636" },
  { name: "Topa Branch", location: "Hanumannagar Kankalini Municipality-7, Hanumannagar, Saptari", phone: "031-580094", email: "info.topa@mslbsl.com.np", manager: "Mr. Raja Ram Chaudhary", mobile: "9765738642" },
  { name: "Maleth Branch", location: "Kanchanrup Municipality-6, Maleth, Saptari", phone: "Not listed", email: "info.maleth@mslbsl.com.np", manager: "Indira Katwal", mobile: "9765738647" },
  { name: "Kathauna Branch", location: "Shambhunath Municipality-6, Kathauna, Saptari", phone: "031-410043", email: "info.kathauna@mslbsl.com.np", manager: "Rajnikant Chaudhary", mobile: "9765738651" },
  { name: "Arnaha Branch", location: "Shambhunath Rural Municipality-12, Arnaha, Saptari", phone: "Not listed", email: "info.arnaha@mslbsl.com.np", manager: "Tara Kanat Chaudhary", mobile: "9765738656" },
  { name: "Rajbiraj Branch", location: "Rajbiraj Municipality-5, Saptari", phone: "031-520858", email: "info.rajbiraj@mslbsl.com.np", manager: "Kishor Kumar Mehata", mobile: "9765738660" },
  { name: "Kushaha Branch", location: "Surunga Municipality-6, Kushaha, Saptari", phone: "Not listed", email: "info.kushaha@mslbsl.com.np", manager: "Chatur Narayan Chaudhary", mobile: "9765738664" },
  { name: "Malhaniya Branch", location: "Balan Bihul Rural Municipality-1, Malhaniya, Saptari", phone: "Not listed", email: "info.malhaniya@mslbsl.com.np", manager: "Jitan Kumar Kamait", mobile: "9765738668" },
  { name: "Beltar Branch", location: "Chaudandigadhi Municipality-6, Beltar, Udayapur", phone: "035-440433", email: "info.beltar@mslbsl.com.np", manager: "Babita Chaudhary", mobile: "9765738672" },
  { name: "Gaighat Branch", location: "Triyuga Municipality-11, Gaighat, Udayapur", phone: "035-422942", email: "info.gaighat@mslbsl.com.np", manager: "Anil Kumar Chaudhary", mobile: "9765738675" },
  { name: "Rampur Branch", location: "Belaka Municipality-9, Rampur Thoksila, Udayapur", phone: "035-430030", email: "info.rampur@mslbsl.com.np", manager: "Shyam Prakash Rai", mobile: "9765738679" },
  { name: "Murkuchi Nepaltar Branch", location: "Udaypurgadhi Rural Municipality-6, Nepaltar, Udayapur", phone: "Not listed", email: "info.murkuchi@mslbsl.com.np", manager: "Padam Kumar Karki", mobile: "9765738682" },
  { name: "Lahan Branch", location: "Lahan Municipality-1, Lahan, Siraha", phone: "033-564025", email: "info.lahan@mslbsl.com.np", manager: "Mr. Chandra Shekhar Chaudhary", mobile: "9765738685" },
  { name: "Bhagwanpur Branch", location: "Bhagwanpur Rural Municipality-1, Bhagwanpur, Siraha", phone: "Not listed", email: "info.bhagwanpur@mslbsl.com.np", manager: "Mr. Ashok Kumar Sah", mobile: "9765738689" },
  { name: "Kalyanpur Jawadhi Branch", location: "Mirchaiya Municipality-5, Mirchaiya, Siraha", phone: "Not listed", email: "info.kjabdi@mslbsl.com.np", manager: "Mr. Bhupendra Prasad Chaudhary", mobile: "9765738693" },
  { name: "Diktel Branch", location: "Rupakot Majhuwagadhi Municipality-1, Diktel, Khotang", phone: "036-420603", email: "info.diktel@mslbsl.com.np", manager: "Chet Prasad Pahadi", mobile: "9765738696" },
  { name: "Arkhaule Branch", location: "Haleshi Tuwachung Municipality-10, Arkhaule, Khotang", phone: "Not listed", email: "info.arkhaule@mslbsl.com.np", manager: "Mr. Prakash Aryal", mobile: "9765738700" },
  { name: "Khotang Bazzar Branch", location: "Khotehang Rural Municipality-7, Khotangbazzar, Khotang", phone: "036-413020", email: "info.khotang@mslbsl.com.np", manager: "Mr. Gopal Prasad Sah", mobile: "9765738703" },
  { name: "Chatara Branch", location: "Barah Municipality-2, Bairwan, Sunsari", phone: "025-550126", email: "info.chatara@mslbsl.com.np", manager: "Binita Raya", mobile: "9765738707" },
  { name: "Bange Branch", location: "Barah Municipality-7, Bange, Sunsari", phone: "Not listed", email: "info.bange@mslbsl.com.np", manager: "Madan Adhakari", mobile: "9765738710" },
  { name: "Rambazzar Branch", location: "Shidhicharan Municipality-11, Okhaldhunga", phone: "Not listed", email: "info.okhaldhunga@mslbsl.com.np", manager: "Eknath Koirala", mobile: "9765738713" },
  { name: "Manebhanjyang Branch", location: "Manebhanjyang Rural Municipality-5, Okhaldhunga", phone: "Not listed", email: "info.manebhanjyang@mslbsl.com.np", manager: "Krishna Kafle", mobile: "9765738717" },
  { name: "Bhojpur Branch", location: "Bhojpur Municipality-7, Bhojpur", phone: "029-420628", email: "info.bhojpur@mslbsl.com.np", manager: "Rabilal Chaudhary", mobile: "9765738721" },
  { name: "Ghoretar Branch", location: "Hatuwagadhi Rural Municipality-1, Ghodetar Bazzar, Bhojpur", phone: "029-412034", email: "info.ghoretar@mslbsl.com.np", manager: "Mr. Ganesh Bahadur Khadaka", mobile: "9765738727" },
  { name: "Kapilakot Branch", location: "Marin Rural Municipality-6, Kapilakot, Sindhuli", phone: "Not listed", email: "info.kapilakot@mslbsl.com.np", manager: "Man Bahadur Katwal", mobile: "9765738724" },
  { name: "Khanyakhark Branch", location: "Golanjor Rural Municipality-5, Sindhuli", phone: "047-691981", email: "inof.khanyakharka@mslbsl.com.np", manager: "Dinesh Raut", mobile: "9765738731" },
  { name: "Jorpati Branch", location: "Chhathar Jorpati Rural Municipality-2, Dhankuta", phone: "026-404170", email: "info.jorpati@mslbsl.com.np", manager: "Mr. Bibek Niraula", mobile: "9765738734" },
  { name: "Ramechhap Branch", location: "Ramechhap Municipality-5, Ramechhap Dada, Ramechhap", phone: "048-400115", email: "info.ramechhapdata@mslbsl.com.np", manager: "Nirmalsingh Rai", mobile: "9765738737" },
  { name: "Balankha Branch", location: "Aamchok Rural Municipality-4, Balankha Bazar, Bhojpur", phone: "Not listed", email: "info.balankha@mslbsl.com.np", manager: "Rajesh Kumar Chaudhary", mobile: "9765738740" },
  { name: "Chhinnamasta Branch", location: "Chhinnamasta Rural Municipality-3, Chhinnamasta Bazar, Saptari", phone: "Not listed", email: "info.chhinnamasta@mslbsl.com.np", manager: "Mr. Durganand Yadav", mobile: "9765738743" },
  { name: "Chakmake Branch", location: "Tinpatan Rural Municipality-11, Chakmake Bazar, Sindhuli", phone: "Not listed", email: "info.chakmake@mslbsl.com.np", manager: "Rama Kumari Budhatoki", mobile: "9765738746" },
  { name: "Ausidada Branch", location: "Fedap Rural Municipality-1, Asusi Dada Bazar, Terhathum", phone: "Not listed", email: "info.ausidada@mslbsl.com.np", manager: "Ramesh Yadav", mobile: "9765738749" },
  { name: "Godaita Branch", location: "Godaita Municipality-8, Godaita Bazar, Sarlahi", phone: "Not listed", email: "info.godeta@mslbsl.com.np", manager: "Mrigendra Chaudhary", mobile: "9765738752" },
  { name: "Jhumka Branch", location: "Ramdhuni Municipality-5, Jhumka Bazar, Sunsari", phone: "025-562708", email: "info.jhumka@mslbsl.com.np", manager: "Sangeeta Chaudhary", mobile: "9765738755" },
  { name: "Nele Branch", location: "Thulung Dudhakoshi Rural Municipality-1, Khotang/Solukhumbu area", phone: "Not listed", email: "info.nele@mslbsl.com.np", manager: "Shanta Kala Rai", mobile: "9765738758" },
  { name: "Ramgopalpur Branch", location: "Ramgopalpur Municipality-4, Mahottari", phone: "Not listed", email: "info.ramgopalpur@mslbsl.com.np", manager: "Ananddev Chaudhary", mobile: "9765738761" },
  { name: "Num Branch", location: "Makalu Rural Municipality-5, Num Bazar, Sankhuwasabha", phone: "Not listed", email: "info.num@mslbsl.com.np", manager: "Arjun Niraula", mobile: "9765738764" },
  { name: "Balawa Branch", location: "Balawa Municipality-6, Balawa, Mahottari", phone: "044-400045", email: "info.baluwa@mslbsl.com.np", manager: "Devnath Ram", mobile: "9765738767" },
  { name: "Haripurwa Branch", location: "Haripurwa Municipality-5, Haripurwa, Sarlahi", phone: "Not listed", email: "info.haripurwa@mslbsl.com.np", manager: "Dev Kant Dhami", mobile: "9765738770" },
  { name: "Ghorakhori Branch", location: "Ghorakhori-6, Okhaldhunga", phone: "Not listed", email: "info.ghorakhori@mslbsl.com.np", manager: "Mr. Mukesh Prasad Chaudhary", mobile: "9765738773" },
  { name: "Panchkhal Branch", location: "Panchkhal Municipality-4, Kavrepalanchok", phone: "Not listed", email: "info.panchkhal@mslbsl.com.np", manager: "Sunita K.C.", mobile: "9765738776" },
  { name: "Dhulikhel Branch", location: "Dhulikhel Municipality-6, Kavrepalanchok", phone: "Not listed", email: "info.dhulikhel@mslbsl.com.np", manager: "Prawesh Rijal", mobile: "9765738779" },
  { name: "Ghatbesi Branch", location: "Gajuri Rural Municipality-5, Ghatbesi, Dhading", phone: "Not listed", email: "info.ghatbesi@mslbsl.com.np", manager: "Rajan Koirala", mobile: "9765738782" },
  { name: "Hattigauda Branch", location: "Bidur Municipality-8, Nuwakot", phone: "Not listed", email: "info.hattigauda@mslbsl.com.np", manager: "Shivhari Bhattari", mobile: "9765738785" },
  { name: "Talamarang Branch", location: "Melamchi Municipality-6, Sindhupalchok", phone: "Not listed", email: "info.talamarang@mslbsl.com.np", manager: "Branch Manager", mobile: "Not listed" }
];

export default function MahuliBranchDirectoryGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [columns, setColumns] = useState(3);
  const [padding, setPadding] = useState(16);
  const [margin, setMargin] = useState(10);

  const filteredBranches = branchesData.filter(b =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.manager.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-20 max-w-7xl mx-auto font-sans bg-slate-50 min-h-screen text-slate-800">
      <header className="mb-6 border-b pb-4">
        <h2 className="text-3xl font-extrabold text-blue-900">Mahuli Laghubitta - Branch Directory</h2>
        <p className="text-sm text-slate-600 mt-1">Agnisair Krishnasawaran‑6, Mahuli, Saptari</p>
      </header>

      {/* Control Panel */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex-1 min-w-[240px]">
          <input
            type="text"
            placeholder="Search by branch name, location, or manager..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-4 text-sm font-medium">
          <label className="flex items-center gap-2">
            Columns:
            <select
              value={columns}
              onChange={(e) => setColumns(Number(e.target.value))}
              className="p-1 border rounded bg-white"
            >
              <option value={1}>1 Col</option>
              <option value={2}>2 Cols</option>
              <option value={3}>3 Cols</option>
              <option value={4}>4 Cols</option>
            </select>
          </label>

          <label className="flex items-center gap-2">
            Padding:
            <input
              type="range"
              min="8"
              max="30"
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
              className="w-24 accent-blue-600"
            />
          </label>
        </div>
      </div>

      {/* Grid Container styled with Box Model layers */}
      <div
        className="grid gap-4 transition-all duration-300"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {filteredBranches.map((branch, index) => (
          /* Outer Margin Box Layer */
          <div
            key={index}
            className="bg-amber-50/50 border border-dashed border-amber-300 rounded-lg"
            style={{ margin: `${margin}px` }}
          >
            {/* Border & Padding Box Layer */}
            <div
              className="bg-emerald-50/40 rounded-md border-2 border-blue-600 shadow-sm transition-all"
              style={{ padding: `${padding}px` }}
            >
              {/* Inner Content Box Layer */}
              <div className="bg-white p-4 rounded border border-slate-200 shadow-inner">
                <h4 className="text-lg font-bold text-blue-900 border-b pb-1 mb-2">
                  {branch.name}
                </h4>
                <div className="text-xs space-y-1.5 text-slate-700">
                  <p><strong>Location:</strong> {branch.location}</p>
                  <p><strong>Phone:</strong> {branch.phone}</p>
                  <p><strong>Email:</strong> {branch.email}</p>
                  <p><strong>Manager:</strong> {branch.manager}</p>
                  <p><strong>Mobile:</strong> {branch.mobile}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBranches.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          No branches found matching your search criteria.
        </div>
      )}
    </div>
  );
}