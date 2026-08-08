import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Package, Plus, Printer, Receipt, Search, Trash2, Wallet } from "lucide-react";
import { toast } from "sonner";
import {
  EmptyRow,
  SkeletonRows,
  SortHead,
  TablePager,
  useFakeLoading,
  useTableData,
} from "@/components/data-table";
import { PageHeader } from "@/components/page-primitives";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Invoice, Part } from "@/lib/mock-data";
import { actions, money, money2, partStatus, prettyDate, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory & Billing · AutoServe" },
      {
        name: "description",
        content:
          "Track spare parts stock levels and issue, print and settle customer invoices in one place.",
      },
      { property: "og:title", content: "Inventory & Billing · AutoServe" },
      {
        property: "og:description",
        content: "Parts stock with low-stock alerts plus printable invoices and payment recording.",
      },
    ],
  }),
  component: InventoryPage,
});

function InventoryPage() {
  const state = useAppState();
  const loading = useFakeLoading();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [confirmPart, setConfirmPart] = useState<string | null>(null);

  const pt = useTableData<Part>(state.parts, (p) => `${p.name} ${p.sku} ${p.category}`);
  const it = useTableData<Invoice>(state.invoices, (i) => `${i.id} ${i.customerId} ${i.payment}`);

  const nameOf = (id: string) => state.customers.find((c) => c.id === id)?.name ?? "—";
  const outstanding = state.invoices
    .filter((i) => i.payment !== "paid")
    .reduce((s, i) => s + i.amount + i.tax, 0);

  return (
    <>
      <PageHeader
        title="Inventory & Billing"
        subtitle="Keep the shelves stocked and the invoices settled."
      />

      <Tabs defaultValue="inventory">
        <TabsList className="h-11 rounded-xl">
          <TabsTrigger value="inventory" className="gap-2 rounded-lg px-4">
            <Package className="size-4" /> Inventory
          </TabsTrigger>
          <TabsTrigger value="billing" className="gap-2 rounded-lg px-4">
            <Receipt className="size-4" /> Billing
          </TabsTrigger>
        </TabsList>

        {/* ------------------------------- Inventory ------------------------------ */}
        <TabsContent value="inventory" className="mt-5 space-y-5">
          <div className="card-surface overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={pt.query}
                  onChange={(e) => pt.setQuery(e.target.value)}
                  placeholder="Search parts, SKU or category…"
                  className="pl-9"
                />
              </div>
              <AddPartDialog />
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <SortHead<Part> label="Part" sortBy="name" state={pt} />
                    <SortHead<Part> label="SKU" sortBy="sku" state={pt} className="hidden md:table-cell" />
                    <SortHead<Part> label="Category" sortBy="category" state={pt} className="hidden lg:table-cell" />
                    <SortHead<Part> label="Stock" sortBy="stock" state={pt} />
                    <SortHead<Part> label="Price" sortBy="price" state={pt} className="text-right" />
                    <SortHead<Part> label="Status" state={pt} />
                    <SortHead<Part> label="" state={pt} className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <SkeletonRows cols={7} />
                  ) : pt.rows.length === 0 ? (
                    <EmptyRow colSpan={7} message="No parts match your search." />
                  ) : (
                    pt.rows.map((p) => {
                      const st = partStatus(p);
                      return (
                        <TableRow
                          key={p.id}
                          className={cn(
                            "transition-colors hover:bg-muted/50",
                            st === "low-stock" && "bg-warning/5",
                            st === "out-of-stock" && "bg-destructive/5",
                          )}
                        >
                          <TableCell className="font-medium">{p.name}</TableCell>
                          <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                            {p.sku}
                          </TableCell>
                          <TableCell className="hidden text-muted-foreground lg:table-cell">
                            {p.category}
                          </TableCell>
                          <TableCell className="tabular-nums font-semibold">{p.stock}</TableCell>
                          <TableCell className="text-right tabular-nums">{money2(p.price)}</TableCell>
                          <TableCell>
                            <StatusBadge status={st} />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Delete part"
                              onClick={() => setConfirmPart(p.id)}
                            >
                              <Trash2 className="size-4 text-muted-foreground" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
            <TablePager page={pt.page} pageCount={pt.pageCount} total={pt.total} setPage={pt.setPage} />
          </div>
        </TabsContent>

        {/* -------------------------------- Billing ------------------------------ */}
        <TabsContent value="billing" className="mt-5 space-y-5">
          <div className="card-surface flex flex-wrap items-center gap-6 p-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Outstanding</p>
              <p className="font-display text-2xl font-bold">{money(outstanding)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Invoices</p>
              <p className="font-display text-2xl font-bold">{state.invoices.length}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Overdue</p>
              <p className="font-display text-2xl font-bold text-destructive">
                {state.invoices.filter((i) => i.payment === "overdue").length}
              </p>
            </div>
          </div>

          <div className="card-surface overflow-hidden">
            <div className="border-b border-border p-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={it.query}
                  onChange={(e) => it.setQuery(e.target.value)}
                  placeholder="Search invoices…"
                  className="pl-9"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <SortHead<Invoice> label="Invoice #" sortBy="id" state={it} />
                    <SortHead<Invoice> label="Customer" state={it} />
                    <SortHead<Invoice> label="Issued" sortBy="issued" state={it} className="hidden sm:table-cell" />
                    <SortHead<Invoice> label="Due" sortBy="due" state={it} className="hidden lg:table-cell" />
                    <SortHead<Invoice> label="Amount" sortBy="amount" state={it} className="text-right" />
                    <SortHead<Invoice> label="Payment" sortBy="payment" state={it} />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <SkeletonRows cols={6} />
                  ) : it.rows.length === 0 ? (
                    <EmptyRow colSpan={6} message="No invoices match your search." />
                  ) : (
                    it.rows.map((i) => (
                      <TableRow
                        key={i.id}
                        onClick={() => setInvoice(i)}
                        className="cursor-pointer transition-colors hover:bg-muted/50"
                      >
                        <TableCell className="font-mono text-xs font-semibold">{i.id}</TableCell>
                        <TableCell className="font-medium">{nameOf(i.customerId)}</TableCell>
                        <TableCell className="hidden text-muted-foreground sm:table-cell">
                          {prettyDate(i.issued)}
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground lg:table-cell">
                          {prettyDate(i.due)}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {money2(i.amount + i.tax)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={i.payment} />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <TablePager page={it.page} pageCount={it.pageCount} total={it.total} setPage={it.setPage} />
          </div>
        </TabsContent>
      </Tabs>

      {/* Printable invoice detail */}
      <Sheet open={!!invoice} onOpenChange={(o) => !o && setInvoice(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {invoice && (
            <>
              <SheetHeader>
                <SheetTitle>Invoice {invoice.id}</SheetTitle>
                <SheetDescription>
                  Issued {prettyDate(invoice.issued)} · due {prettyDate(invoice.due)}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-5 px-4 pb-8">
                <div className="rounded-2xl border border-border p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-lg font-bold">AutoServe</p>
                      <p className="text-xs text-muted-foreground">
                        24 Workshop Lane · Bengaluru 560001
                      </p>
                    </div>
                    <StatusBadge status={invoice.payment} />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        Billed to
                      </p>
                      <p className="mt-1 font-medium">{nameOf(invoice.customerId)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        Booking
                      </p>
                      <p className="mt-1 font-mono text-xs">{invoice.bookingId}</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
                    <Row label="Service charges" value={money2(invoice.amount)} />
                    <Row label="Tax (18% GST)" value={money2(invoice.tax)} />
                    <div className="flex items-center justify-between border-t border-border pt-3 text-base font-bold">
                      <span>Total</span>
                      <span className="tabular-nums">{money2(invoice.amount + invoice.tax)}</span>
                    </div>
                    {invoice.method && (
                      <p className="pt-1 text-xs text-muted-foreground">
                        Paid via {invoice.method}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => window.print()}>
                    <Printer className="size-4" /> Print invoice
                  </Button>
                  {invoice.payment !== "paid" && (
                    <RecordPaymentDialog
                      invoice={invoice}
                      onDone={(method) => setInvoice({ ...invoice, payment: "paid", method })}
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!confirmPart} onOpenChange={(o) => !o && setConfirmPart(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this part?</AlertDialogTitle>
            <AlertDialogDescription>
              It will no longer be available when creating jobs. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (confirmPart) actions.deletePart(confirmPart);
                toast.success("Part removed from inventory");
                setConfirmPart(null);
              }}
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="tabular-nums text-foreground">{value}</span>
    </div>
  );
}

function AddPartDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "",
    stock: "",
    reorderLevel: "5",
    price: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next["name"] = "Enter the part name.";
    if (form.sku.trim().length < 3) next["sku"] = "Enter a SKU code.";
    if (form.category.trim().length < 2) next["category"] = "Enter a category.";
    if (Number(form.price) <= 0) next["price"] = "Enter a price above zero.";
    if (form.stock === "" || Number(form.stock) < 0) next["stock"] = "Enter the stock quantity.";
    setErrors(next);
    if (Object.keys(next).length) return;
    actions.addPart({
      name: form.name,
      sku: form.sku.toUpperCase(),
      category: form.category,
      stock: Number(form.stock),
      reorderLevel: Number(form.reorderLevel) || 5,
      price: Number(form.price),
    });
    toast.success(`${form.name} added to inventory`);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" /> Add Part
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add part</DialogTitle>
          <DialogDescription>Add a spare part to the workshop inventory.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["name", "Part name", "Brake Pad Set", "text"],
                ["sku", "SKU", "BRK-CER-02", "text"],
                ["category", "Category", "Braking", "text"],
                ["price", "Unit price (USD)", "89", "number"],
                ["stock", "Stock qty", "20", "number"],
                ["reorderLevel", "Reorder level", "5", "number"],
              ] as const
            ).map(([key, label, ph, type]) => (
              <div key={key} className="space-y-2">
                <Label htmlFor={key}>{label}</Label>
                <Input
                  id={key}
                  type={type}
                  value={form[key]}
                  placeholder={ph}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  aria-invalid={!!errors[key]}
                />
                {errors[key] && (
                  <p className="text-xs font-medium text-destructive">{errors[key]}</p>
                )}
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save part</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function RecordPaymentDialog({
  invoice,
  onDone,
}: {
  invoice: Invoice;
  onDone: (method: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState("Card");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Wallet className="size-4" /> Record Payment
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record payment</DialogTitle>
          <DialogDescription>
            Settle {invoice.id} for {money2(invoice.amount + invoice.tax)}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label>Payment method</Label>
          <Select value={method} onValueChange={setMethod}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["Card", "Cash", "UPI", "Bank Transfer"].map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              actions.recordPayment(invoice.id, method);
              onDone(method);
              toast.success(`Payment recorded for ${invoice.id}`, { description: `via ${method}` });
              setOpen(false);
            }}
          >
            Mark as paid
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
