"use client";

import { useAppState } from "@/contexts/app-state";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ServiceLogo } from "@/components/subscriptions/service-logo";
import { formatCurrency } from "@/lib/utils";

export default function SharedAccountsPage() {
  const { subscriptions, profile } = useAppState();
  const withShared = subscriptions.filter((s) => s.shared_with?.trim());
  const currency = "USD";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Shared Accounts</h1>
        <p className="text-muted-foreground">Family & team subscriptions</p>
      </div>
      <Tabs defaultValue="family" className="w-full">
        <TabsList className="rounded-[12px]">
          <TabsTrigger value="family" className="rounded-[10px]">Family</TabsTrigger>
          <TabsTrigger value="team" className="rounded-[10px]">Team</TabsTrigger>
        </TabsList>
        <TabsContent value="family" className="mt-4">
          <div className="space-y-3">
            {withShared.length === 0 ? (
              <p className="rounded-[12px] border border-dashed border-border bg-card/50 py-8 text-center text-muted-foreground">
                No shared subscriptions yet. Add &quot;Shared members&quot; when adding or editing a subscription.
              </p>
            ) : (
              withShared.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between rounded-[12px] border border-border bg-card p-4"
                >
                  <div className="flex items-center gap-3">
                    <ServiceLogo serviceName={sub.service_name} logoUrl={null} size={40} />
                    <div>
                      <p className="font-medium">{sub.service_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {sub.shared_with ?? "—"}
                      </p>
                    </div>
                  </div>
                  <p className="font-medium">{formatCurrency(Number(sub.monthly_cost), currency)}</p>
                </div>
              ))
            )}
          </div>
        </TabsContent>
        <TabsContent value="team" className="mt-4">
          <p className="rounded-[12px] border border-dashed border-border bg-card/50 py-8 text-center text-muted-foreground">
            Team tab — same shared subscriptions shown under Family for now.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
