import React from "react";
import { TopNav } from "./dashboard/TopNav";
import { ContractSummaryHero } from "./dashboard/ContractSummaryHero";
import { BudgetHealthCard } from "./dashboard/BudgetHealthCard";
import { UsageMeterCard } from "./dashboard/UsageMeterCard";
import { ProvisionedVsBilledCard } from "./dashboard/ProvisionedVsBilledCard";
import { ActionsAlertsCard } from "./dashboard/ActionsAlertsCard";
import { ResourceSnapshotCard } from "./dashboard/ResourceSnapshotCard";
import { SpendMixCard } from "./dashboard/SpendMixCard";
import { CommitmentSummaryCard } from "./dashboard/CommitmentSummaryCard";
import { ClusterDistributionCard } from "./dashboard/ClusterDistributionCard";
import { InvoicesDocumentsCard } from "./dashboard/InvoicesDocumentsCard";

function Home() {
  return (
    <div className="min-h-screen bg-[#F6F9FC]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <TopNav />

      {/* Main content */}
      <main className="pt-[88px] pb-10 px-6 max-w-[1512px] mx-auto">
        {/* Row 1: Hero + Budget Health */}
        <div className="grid grid-cols-12 gap-5 mb-5">
          <div className="col-span-9">
            <ContractSummaryHero />
          </div>
          <div className="col-span-3">
            <BudgetHealthCard />
          </div>
        </div>

        {/* Row 2: Usage Meter + Provisioned vs Billed + Actions & Alerts */}
        <div className="grid grid-cols-12 gap-5 mb-5">
          <div className="col-span-4">
            <UsageMeterCard />
          </div>
          <div className="col-span-5">
            <ProvisionedVsBilledCard />
          </div>
          <div className="col-span-3">
            <ActionsAlertsCard />
          </div>
        </div>

        {/* Row 3: Resource Snapshot + Spend Mix + Commitment Summary + Cluster Distribution + Invoices */}
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-2">
            <ResourceSnapshotCard />
          </div>
          <div className="col-span-3">
            <SpendMixCard />
          </div>
          <div className="col-span-3">
            <CommitmentSummaryCard />
          </div>
          <div className="col-span-2">
            <ClusterDistributionCard />
          </div>
          <div className="col-span-2">
            <InvoicesDocumentsCard />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;
