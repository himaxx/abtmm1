
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import AboutABTMM from './pages/AboutABTMM';
import NationalCommittee from './pages/NationalCommittee';
import Contact from './pages/Contact';
import AdarshParivar from './pages/AdarshParivar';
import Achievements from './pages/Achievements';
import AchievementDetail from './pages/AchievementDetail';
import SakshamNaari from './pages/SakshamNaari';
import SamriddhRashtra from './pages/SamriddhRashtra';
import ShikshaPariyojana from './pages/ShikshaPariyojana';
import Humsafar from './pages/Humsafar';
import Ankuram from './pages/Ankuram';
import Parvarish from './pages/Parvarish';
import Samvaad from './pages/Samvaad';
import Baghban from './pages/Baghban';
import ShriUtsav from './pages/ShriUtsav';
import Rachna from './pages/Rachna';
import Kalpataru from './pages/Kalpataru';
import Kaamdhenu from './pages/Kaamdhenu';
import GlobalConnect from './pages/GlobalConnect';
import Srijan from './pages/Srijan';
import Aarogyam from './pages/Aarogyam';
import Niramay from './pages/Niramay';
import Rohini from './pages/Rohini';
import Prabuddha from './pages/Prabuddha';
import TattvaGyan from './pages/TattvaGyan';
import TerapanthDarshan from './pages/TerapanthDarshan';
import JainScholar from './pages/JainScholar';
import TattvaVigya from './pages/TattvaVigya';
import SEP from './pages/SEP';
import Upanishad from './pages/Upanishad';
import SkillUp from './pages/SkillUp';

// Placeholder components for other pages
const UnderConstruction = ({ title }: { title: string }) => (
  <div className="py-20 text-center min-h-[50vh]">
    <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
    <p className="text-gray-500">This page is currently under development to match the original structure.</p>
    <div className="mt-8">
      <div className="animate-spin inline-block w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full"></div>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/abtmm" element={<AboutABTMM />} />
          <Route path="/about/national-committee" element={<NationalCommittee />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/achievements/:id" element={<AchievementDetail />} />

          {/* Catch-all/Placeholder routes for demonstration of structure */}
          <Route path="/about/kanya-mandal" element={<UnderConstruction title="Kanya Mandal" />} />
          <Route path="/about/rohini" element={<UnderConstruction title="About ROHINI" />} />
          <Route path="/about/pillars" element={<UnderConstruction title="Pillars of Strength" />} />
          <Route path="/about/branches" element={<UnderConstruction title="Our Branches" />} />
          <Route path="/about/directory" element={<UnderConstruction title="Members Directory" />} />
          <Route path="/about/awards" element={<UnderConstruction title="Awards" />} />
          <Route path="/about-terapanth" element={<UnderConstruction title="About Terapanth" />} />

          {/* Activity Routes */}
          <Route path="/activities" element={<UnderConstruction title="Activities Overview" />} />
          <Route path="/activities/adarsh-parivar" element={<AdarshParivar />} />
          <Route path="/activities/saksham-naari" element={<SakshamNaari />} />
          <Route path="/activities/samriddh-rastra" element={<SamriddhRashtra />} />
          <Route path="/activities/shiksha" element={<ShikshaPariyojana />} />
          <Route path="/activities/humsafar" element={<Humsafar />} />
          <Route path="/activities/ankuram" element={<Ankuram />} />
          <Route path="/activities/parvarish" element={<Parvarish />} />
          <Route path="/activities/samvaad" element={<Samvaad />} />
          <Route path="/activities/baghban" element={<Baghban />} />
          <Route path="/activities/shri-utsav" element={<ShriUtsav />} />
          <Route path="/activities/rachna" element={<Rachna />} />
          <Route path="/activities/kalpataru" element={<Kalpataru />} />
          <Route path="/activities/kaamdhenu" element={<Kaamdhenu />} />
          <Route path="/activities/global-connect" element={<GlobalConnect />} />
          <Route path="/activities/srijan" element={<Srijan />} />
          <Route path="/activities/aarogyam" element={<Aarogyam />} />
          <Route path="/activities/niramay" element={<Niramay />} />
          <Route path="/activities/rohini" element={<Rohini />} />
          <Route path="/activities/prabuddha" element={<Prabuddha />} />
          <Route path="/activities/tattva-gyan" element={<TattvaGyan />} />
          <Route path="/activities/terapanth-darshan" element={<TerapanthDarshan />} />
          <Route path="/activities/jain-scholar" element={<JainScholar />} />
          <Route path="/activities/tattva-vigya" element={<TattvaVigya />} />
          <Route path="/activities/sep" element={<SEP />} />
          <Route path="/activities/upanishad" element={<Upanishad />} />
          <Route path="/activities/skill-up" element={<SkillUp />} />
          <Route path="/activities/other" element={<UnderConstruction title="Other Activities" />} />

          <Route path="/courses" element={<UnderConstruction title="Courses" />} />
          <Route path="/gallery" element={<UnderConstruction title="Gallery" />} />
          <Route path="/downloads" element={<UnderConstruction title="Downloads" />} />

          <Route path="*" element={<UnderConstruction title="404 - Page Not Found" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
