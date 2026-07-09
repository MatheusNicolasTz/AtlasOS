"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Package, Plus } from "lucide-react";
import { inventoryProducts } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";
import {
  TableContainer,
  THead,
  TH,
  TR,
  TD,
  type SortDirection,
} from "@/components/ui/Table";
import { type Tone } from "@/components/ui/tones";

const statusConfig: Record<string, { label: string; tone: Tone }> = {
  healthy: { label: "Healthy", tone: "success" },
  low: { label: "Low stock", tone: "warning" },
  critical: { label: "Critical", tone: "danger" },
  overstocked: { label: "Overstocked", tone: "neutral" },
};

const categories = ["All", "Hardware", "Networking", "Security", "Display", "Storage", "Peripherals"];

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortKey, setSortKey] = useState<string | null>("stock");
  const [direction, setDirection] = useState<SortDirection>("asc");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    const rows = inventoryProducts.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
    );
    if (sortKey) {
      rows.sort((a, b) => {
        const value = (p: (typeof rows)[number]) =>
          sortKey === "name"
            ? p.name
            : sortKey === "stock"
              ? p.stock
              : p.price * p.stock;
        const va = value(a);
        const vb = value(b);
        const cmp =
          typeof va === "number" && typeof vb === "number"
            ? va - vb
            : String(va).localeCompare(String(vb));
        return direction === "asc" ? cmp : -cmp;
      });
    }
    return rows;
  }, [search, category, sortKey, direction]);

  const onSort = (key: string) => {
    if (sortKey === key) {
      setDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setDirection(key === "name" ? "asc" : "desc");
    }
  };

  const alerts = inventoryProducts.filter(
    (p) => p.status === "critical" || p.status === "low"
  );
  const criticalCount = alerts.filter((a) => a.status === "critical").length;
  const totalValue = inventoryProducts.reduce((s, p) => s + p.price * p.stock, 0);
  const totalItems = inventoryProducts.reduce((s, p) => s + p.stock, 0);

  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total SKUs" value={inventoryProducts.length} hint="Across 6 categories" tone="primary" icon={Package} delay={0} />
        <StatCard label="Total units" value={totalItems} hint="In all warehouses" tone="primary" delay={1} />
        <StatCard
          label="Stock value"
          value={totalValue}
          format={(v) => formatCurrency(v, "USD", true)}
          hint="At retail price"
          tone="primary"
          delay={2}
        />
        <StatCard
          label="Alerts"
          value={alerts.length}
          hint={`${criticalCount} critical`}
          tone="danger"
          icon={AlertTriangle}
          delay={3}
        />
      </div>

      {/* Alert banner */}
      {alerts.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-warning/25 bg-warning/10 px-4 py-3">
          <AlertTriangle className="h-4 w-4 shrink-0 text-warning" />
          <p className="flex-1 text-sm text-ink-2">
            <strong className="font-semibold text-ink">
              {criticalCount} critical
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-ink">
              {alerts.length - criticalCount} low-stock
            </strong>{" "}
            items require attention
          </p>
          <Button variant="secondary" size="sm">
            Reorder now
          </Button>
        </div>
      )}

      {/* Table */}
      <Card flush>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 md:px-6">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <SearchInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products or SKU…"
              containerClassName="w-full sm:w-64"
            />
            <SegmentedControl
              options={categories}
              value={category}
              onChange={setCategory}
              className="max-w-full overflow-x-auto"
            />
          </div>
          <Button variant="primary" icon={Plus}>
            Add product
          </Button>
        </div>

        {filtered.length > 0 ? (
          <TableContainer className="max-h-[640px]">
            <THead>
              <TH sortKey="name" activeSortKey={sortKey} direction={direction} onSort={onSort}>
                Product
              </TH>
              <TH>SKU</TH>
              <TH>Category</TH>
              <TH sortKey="stock" activeSortKey={sortKey} direction={direction} onSort={onSort}>
                Stock
              </TH>
              <TH>Status</TH>
              <TH align="right">Price</TH>
              <TH sortKey="value" activeSortKey={sortKey} direction={direction} onSort={onSort} align="right">
                Value
              </TH>
              <TH align="right">Sold/mo</TH>
            </THead>
            <tbody>
              {filtered.map((product) => {
                const stockPct = Math.min(
                  (product.stock / Math.max(product.threshold * 5, 100)) * 100,
                  100
                );
                const config = statusConfig[product.status];
                return (
                  <TR key={product.id} className="cursor-pointer">
                    <TD>
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-3 text-ink-3">
                          <Package className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">
                            {product.name}
                          </p>
                          <p className="truncate text-xs text-ink-3">
                            {product.supplier}
                          </p>
                        </div>
                      </div>
                    </TD>
                    <TD className="font-mono text-xs text-ink-2">{product.sku}</TD>
                    <TD>
                      <Badge tone="neutral">{product.category}</Badge>
                    </TD>
                    <TD>
                      <div className="flex w-28 items-center gap-2.5">
                        <ProgressBar
                          value={stockPct}
                          tone={config.tone}
                          className="h-1 flex-1"
                        />
                        <span className="w-8 text-right font-semibold tabular-nums text-ink">
                          {product.stock}
                        </span>
                      </div>
                    </TD>
                    <TD>
                      <Badge tone={config.tone}>{config.label}</Badge>
                    </TD>
                    <TD align="right" className="tabular-nums text-ink-2">
                      {formatCurrency(product.price)}
                    </TD>
                    <TD align="right" className="font-semibold tabular-nums text-ink">
                      {formatCurrency(product.price * product.stock, "USD", true)}
                    </TD>
                    <TD align="right" className="tabular-nums text-ink-3">
                      {product.soldThisMonth}
                    </TD>
                  </TR>
                );
              })}
            </tbody>
          </TableContainer>
        ) : (
          <div className="p-6">
            <EmptyState
              icon={Package}
              title="No products found"
              description="No products match your search. Try a different term or category."
            />
          </div>
        )}
      </Card>
    </PageShell>
  );
}
