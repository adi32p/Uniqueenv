import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TargetRoles from './components/TargetRoles';
import WhoWeAre from './components/WhoWeAre';
import ComplianceVerticals from './components/ComplianceVerticals';
import ComplianceFramework from './components/ComplianceFramework';
import ExecutionModel from './components/ExecutionModel';
import ComparisonTable from './components/ComparisonTable';
import RiskElimination from './components/RiskElimination';
import Industries from './components/Industries';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TargetRoles />
      <WhoWeAre />
      <ComplianceVerticals />
      <ComplianceFramework />
      <ExecutionModel />
      <ComparisonTable />
      <RiskElimination />
      <Industries />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
