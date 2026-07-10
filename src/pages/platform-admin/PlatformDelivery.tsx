import { useApp } from "@/contexts/AppContext";
import { DriverStatus } from "@/types";
import { Bike, Phone, Clipboard, User, MapPin, CheckCircle2 } from "lucide-react";

const statusStyles: Record<DriverStatus, string> = {
  available: "bg-emerald-100 text-emerald-800",
  on_delivery: "bg-accent/10 text-accent font-semibold",
  offline: "bg-muted text-muted-foreground",
};

const PlatformDelivery = () => {
  const { data } = useApp();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold font-display">Delivery Management</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor drivers, dispatch status, vehicle details, and active order delivery logistics.</p>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/30 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="p-4">Driver</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Vehicle Type</th>
                <th className="p-4">Assigned Order</th>
                <th className="p-4">Pickup Truck</th>
                <th className="p-4">Delivery Address</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {data.drivers.map((driver) => {
                const activeOrder = data.orders.find(o => o.id === driver.currentOrderId);
                return (
                  <tr key={driver.id} className="hover:bg-background/40 transition-colors">
                    <td className="p-4 font-semibold text-foreground">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span>{driver.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-muted-foreground/60" />
                        <span>{driver.phone}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Bike className="h-3.5 w-3.5 text-muted-foreground/60" />
                        <span>{driver.vehicleType || "Motorbike"}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {activeOrder ? (
                        <span className="font-semibold text-primary">{activeOrder.id}</span>
                      ) : (
                        <span className="text-muted-foreground/50">None</span>
                      )}
                    </td>
                    <td className="p-4">
                      {activeOrder ? (
                        <span className="text-muted-foreground">{activeOrder.truckName}</span>
                      ) : (
                        <span className="text-muted-foreground/30">—</span>
                      )}
                    </td>
                    <td className="p-4 max-w-xs truncate">
                      {activeOrder ? (
                        <span className="text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-accent flex-shrink-0" />
                          <span className="truncate">{activeOrder.deliveryAddress}</span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground/30">—</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-semibold capitalize ${statusStyles[driver.status]}`}>
                        {driver.status.replace("_", " ")}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {data.drivers.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-muted-foreground font-medium">
                    No drivers registered on the platform.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlatformDelivery;
