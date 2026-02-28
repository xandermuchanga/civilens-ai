import { useState } from "react";
import { AnimatePresence } from "motion/react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CivicSearch from "./pages/CivicSearch";
import VerificationHub from "./pages/VerificationHub";
import DataIngestion from "./pages/DataIngestion";
import TransparencyEngine from "./pages/TransparencyEngine";
import IdentityLayer from "./pages/IdentityLayer";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard key="dashboard" />;
      case "search":
        return <CivicSearch key="search" />;
      case "verification":
        return <VerificationHub key="verification" />;
      case "ingestion":
        return <DataIngestion key="ingestion" />;
      case "transparency":
        return <TransparencyEngine key="transparency" />;
      case "identity":
        return <IdentityLayer key="identity" />;
      default:
        return <Dashboard key="dashboard" />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
    </Layout>
  );
}
