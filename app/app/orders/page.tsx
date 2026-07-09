"use client";

import { useMemo, useState } from "react";
import { Package, Plus, ShoppingCart, TrendingUp, Truck } from "lucide-react";
import { recentOrders, type OrderStatus } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  TableContainer,
  THead,
  TH,
  TR,
  TD,
  TablePagination,
  type SortDirection,
} from "@/components/ui/Table";
import { type Tone } from "@/components/ui/tones";

const statusTone: Record<OrderStatus, Tone> = {
  pending: "warning",
  processing: "primary",
  shipped: "primary",
  delivered: "success",
  cancelled: "danger",
};

const STATUS_FILTERS = ["all", "pending", "processing", "shipped", "delivered", "cancelled"] as const;
const PAGE_SIZE = 8;

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<(typeof STATUS_FILTERS)[number]>("all");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [direction, setDirection] = useState<SortDirection>("desc");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const rows = recentOrders.filter((order) => {
      const matchesStatus = status === "all" || order.status === status;
      const matchesSearch = `${order.customer} ${order.orderNumber}`
        .toLowerCase()
        .includes(q);
      return matchesStatus && matchesSearch;
    });
    if (sortKey) {
      rows.sort((a, b) => {
        const va = sortKey === "total" ? a.total : a.customer;
        const vb = sortKey === "total" ? b.total : b.customer;
        const cmp =
          typeof va === "number" && typeof vb === "number"
            ? va - vb
            : String(va).localeCompare(String(vb));
        return direction === "asc" ? cmp : -cmp;
      });
    }
    return rows;
  }, [search, status, sortKey, direction]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const onSort = (key: string) => {
    if (sortKey === key) {
      setDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setDirection("desc");
    }
  };

  const activeOrders = recentOrders.filter(
    (o) => o.status !== "delivered" && o.status !== "cancelled"
  ).length;
  const avgOrderValue =
    recentOrders.reduce((sum, o) => sum + o.total, 0) / recentOrders.length;
  const shippedToday = recentOrders.filter((o) => o.status === "shipped").length;

  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Active orders" value={activeOrders} hint="In progress" icon={Package} tone="primary" delay={0} />
        <StatCard label="Shipped today" value={shippedToday} hint="Ready for delivery" icon={Truck} tone="primary" delay={1} />
        <StatCard
          label="Avg order value"
          value={avgOrderValue}
          format={(v) => formatCurrency(v, "USD", true)}
          hint="Across all customers"
          icon={TrendingUp}
          tone="primary"
          delay={2}
        />
      </div>

      {/* Orders table */}
      <Card flush>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 md:px-6">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <SearchInput
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              placeholder="Search orders…"
              containerClassName="w-full sm:w-64"
            />
            <SegmentedControl
              options={STATUS_FILTERS}
              value={status}
              onChange={(value) => {
                setStatus(value);
                setPage(0);
              }}
              className="max-w-full overflow-x-auto"
            />
          </div>
          <Button variant="primary" icon={Plus}>
            New order
          </Button>
        </div>

        {visible.length > 0 ? (
          <>
            <TableContainer className="max-h-[560px]">
              <THead>
                <TH sortKey="customer" activeSortKey={sortKey} direction={direction} onSort={onSort}>
                  Customer
                </TH>
                <TH>Order</TH>
                <TH>Region</TH>
                <TH sortKey="total" activeSortKey={sortKey} direction={direction} onSort={onSort} align="right">
                  Total
                </TH>
                <TH>Status</TH>
                <TH>Delivery</TH>
              </THead>
              <tbody>
                {visible.map((order) => (
                  <TR key={order.id} className="cursor-pointer">
                    <TD>
                      <div className="flex items-center gap-3">
                        <Avatar name={order.customer} initials={order.avatar} />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">
                            {order.customer}
                          </p>
                          <p className="text-xs text-ink-3">
                            {order.items} items
                          </p>
                        </div>
                      </div>
                    </TD>
                    <TD className="font-mono text-xs text-ink-2">
                      {order.orderNumber}
                    </TD>
                    <TD className="text-ink-2">{order.region}</TD>
                    <TD align="right" className="font-semibold tabular-nums text-ink">
                      {formatCurrency(order.total)}
                    </TD>
                    <TD>
                      <Badge tone={statusTone[order.status]} className="capitalize">
                        {order.status}
                      </Badge>
                    </TD>
                    <TD className="text-ink-3">{order.deliveryDate}</TD>
                  </TR>
                ))}
              </tbody>
            </TableContainer>
            <TablePagination
              page={page}
              pageCount={pageCount}
              onPage={setPage}
              totalLabel={`${filtered.length} order${filtered.length === 1 ? "" : "s"}`}
            />
          </>
        ) : (
          <div className="p-6">
            <EmptyState
              icon={ShoppingCart}
              title="No orders found"
              description="No orders match the selected filters. Try adjusting your search."
            />
          </div>
        )}
      </Card>
    </PageShell>
  );
}
