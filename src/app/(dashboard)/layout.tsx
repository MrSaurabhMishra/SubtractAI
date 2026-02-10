"use client";

import * as React from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { AddSubscriptionModal } from "@/components/subscriptions/add-subscription-modal";
import { SearchProvider, useSearch } from "@/contexts/search-context";

function DashboardLayoutInner({ children, sidebarOpen, setSidebarOpen, addModalOpen, setAddModalOpen }: {
  children: React.ReactNode;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  addModalOpen: boolean;
  setAddModalOpen: (v: boolean) => void;
}) {
  const { query, setQuery } = useSearch();
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />
      <div className="flex flex-1 flex-col min-w-0">
        <Header
          onAddSubscription={() => setAddModalOpen(true)}
          onSearchChange={setQuery}
          searchQuery={query}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 p-4 md:p-6 overflow-auto">{children}</main>
      </div>
      <AddSubscriptionModal open={addModalOpen} onOpenChange={setAddModalOpen} />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [addModalOpen, setAddModalOpen] = React.useState(false);

  return (
    <SearchProvider>
      <DashboardLayoutInner
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        addModalOpen={addModalOpen}
        setAddModalOpen={setAddModalOpen}
      >
        {children}
      </DashboardLayoutInner>
    </SearchProvider>
  );
}
