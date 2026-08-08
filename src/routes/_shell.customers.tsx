import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Car, Plus, Search, Trash2, UserRound } from "lucide-react";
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
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Customer, Vehicle } from "@/lib/mock-data";
import { actions, money, prettyDate, useAppState } from "@/lib/store";

export const Route = createFileRoute("/_shell/customers")({
  head: () => ({
    meta: [
      { title: "Customers & Vehicles · AutoServe" },
      {
        name: "description",
        content:
          "Manage customer records and their registered vehicles, with service history and quick add forms.",
      },
      { property: "og:title", content: "Customers & Vehicles · AutoServe" },
      {
        property: "og:description",
        content: "Searchable customer and vehicle directory with full service history.",
      },
    ],
  }),
  component: CustomersPage,
});

function CustomersPage() {
  const state = useAppState();
  const loading = useFakeLoading();
  const [detailCustomer, setDetailCustomer] = useState<Customer | null>(null);
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);
  const [confirm, setConfirm] = useState<{ kind: "customer" | "vehicle"; id: string } | null>(null);

  const ct = useTableData<Customer>(
    state.customers,
    (c) => `${c.name} ${c.phone} ${c.email}`,
  );
  const vt = useTableData<Vehicle>(
    state.vehicles,
    (v) => `${v.plate} ${v.make} ${v.model} ${v.fuel}`,
  );

  const ownerOf = (id: string) => state.customers.find((c) => c.id === id)?.name ?? "Unassigned";
  const vehicleCount = (id: string) => state.vehicles.filter((v) => v.ownerId === id).length;

  function remove() {
    if (!confirm) return;
    if (confirm.kind === "customer") actions.deleteCustomer(confirm.id);
    else actions.deleteVehicle(confirm.id);
    toast.success(`${confirm.kind === "customer" ? "Customer" : "Vehicle"} deleted`);
    setConfirm(null);
  }

  return (
    <>
      <PageHeader
        title="Customers & Vehicles"
        subtitle="One directory for every owner and every car that rolls into the bay."
      />

      <Tabs defaultValue="customers">
        <TabsList className="h-11 rounded-xl">
          <TabsTrigger value="customers" className="gap-2 rounded-lg px-4">
            <UserRound className="size-4" /> Customers
            <span className="ml-1 rounded-full bg-muted px-2 text-xs">{state.customers.length}</span>
          </TabsTrigger>
          <TabsTrigger value="vehicles" className="gap-2 rounded-lg px-4">
            <Car className="size-4" /> Vehicles
            <span className="ml-1 rounded-full bg-muted px-2 text-xs">{state.vehicles.length}</span>
          </TabsTrigger>
        </TabsList>

        {/* ------------------------------- Customers ------------------------------ */}
        <TabsContent value="customers" className="mt-5">
          <div className="card-surface overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={ct.query}
                  onChange={(e) => ct.setQuery(e.target.value)}
                  placeholder="Search by name, phone or email…"
                  className="pl-9"
                />
              </div>
              <AddCustomerDialog />
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <SortHead<Customer> label="Name" sortBy="name" state={ct} />
                    <SortHead<Customer> label="Phone" state={ct} className="hidden md:table-cell" />
                    <SortHead<Customer> label="Email" sortBy="email" state={ct} className="hidden lg:table-cell" />
                    <SortHead<Customer> label="Vehicles" state={ct} />
                    <SortHead<Customer> label="Last Visit" sortBy="lastVisit" state={ct} className="hidden sm:table-cell" />
                    <SortHead<Customer> label="Status" sortBy="status" state={ct} />
                    <SortHead<Customer> label="" state={ct} className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <SkeletonRows cols={7} />
                  ) : ct.rows.length === 0 ? (
                    <EmptyRow colSpan={7} message="No customers match your search." />
                  ) : (
                    ct.rows.map((c) => (
                      <TableRow
                        key={c.id}
                        onClick={() => setDetailCustomer(c)}
                        className="cursor-pointer transition-colors hover:bg-muted/50"
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                              {c.name.split(" ").map((n) => n[0]).join("")}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-medium">{c.name}</p>
                              <p className="font-mono text-[11px] text-muted-foreground">{c.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground md:table-cell">
                          {c.phone}
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground lg:table-cell">
                          {c.email}
                        </TableCell>
                        <TableCell className="tabular-nums">{vehicleCount(c.id)}</TableCell>
                        <TableCell className="hidden text-muted-foreground sm:table-cell">
                          {prettyDate(c.lastVisit)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={c.status} />
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Delete customer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirm({ kind: "customer", id: c.id });
                            }}
                          >
                            <Trash2 className="size-4 text-muted-foreground" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <TablePager page={ct.page} pageCount={ct.pageCount} total={ct.total} setPage={ct.setPage} />
          </div>
        </TabsContent>

        {/* ------------------------------- Vehicles ------------------------------ */}
        <TabsContent value="vehicles" className="mt-5">
          <div className="card-surface overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={vt.query}
                  onChange={(e) => vt.setQuery(e.target.value)}
                  placeholder="Search by plate, make or model…"
                  className="pl-9"
                />
              </div>
              <AddVehicleDialog />
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <SortHead<Vehicle> label="Plate No" sortBy="plate" state={vt} />
                    <SortHead<Vehicle> label="Make / Model" sortBy="make" state={vt} />
                    <SortHead<Vehicle> label="Owner" sortBy="ownerId" state={vt} className="hidden md:table-cell" />
                    <SortHead<Vehicle> label="Fuel" sortBy="fuel" state={vt} className="hidden sm:table-cell" />
                    <SortHead<Vehicle> label="Odometer" sortBy="odometer" state={vt} className="hidden lg:table-cell" />
                    <SortHead<Vehicle> label="Last Service" sortBy="lastService" state={vt} />
                    <SortHead<Vehicle> label="" state={vt} className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <SkeletonRows cols={7} />
                  ) : vt.rows.length === 0 ? (
                    <EmptyRow colSpan={7} message="No vehicles match your search." />
                  ) : (
                    vt.rows.map((v) => (
                      <TableRow
                        key={v.id}
                        onClick={() => setDetailVehicle(v)}
                        className="cursor-pointer transition-colors hover:bg-muted/50"
                      >
                        <TableCell className="font-mono text-xs font-semibold">{v.plate}</TableCell>
                        <TableCell>
                          <p className="font-medium">
                            {v.make} {v.model}
                          </p>
                          <p className="text-[11px] text-muted-foreground">{v.year}</p>
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground md:table-cell">
                          {ownerOf(v.ownerId)}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">{v.fuel}</TableCell>
                        <TableCell className="hidden tabular-nums text-muted-foreground lg:table-cell">
                          {v.odometer.toLocaleString()} km
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {prettyDate(v.lastService)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Delete vehicle"
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirm({ kind: "vehicle", id: v.id });
                            }}
                          >
                            <Trash2 className="size-4 text-muted-foreground" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <TablePager page={vt.page} pageCount={vt.pageCount} total={vt.total} setPage={vt.setPage} />
          </div>
        </TabsContent>
      </Tabs>

      {/* Slide-over: customer detail + history */}
      <Sheet open={!!detailCustomer} onOpenChange={(o) => !o && setDetailCustomer(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {detailCustomer && (
            <>
              <SheetHeader>
                <SheetTitle>{detailCustomer.name}</SheetTitle>
                <SheetDescription>
                  Customer {detailCustomer.id} · joined {prettyDate(detailCustomer.joined)}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6 px-4 pb-8">
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <Field label="Phone" value={detailCustomer.phone} />
                  <Field label="Status" value={detailCustomer.status} />
                  <Field label="Email" value={detailCustomer.email} wide />
                  <Field label="Address" value={detailCustomer.address} wide />
                </dl>
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Vehicles
                  </p>
                  <div className="space-y-2">
                    {state.vehicles
                      .filter((v) => v.ownerId === detailCustomer.id)
                      .map((v) => (
                        <div key={v.id} className="rounded-xl border border-border p-3">
                          <p className="text-sm font-medium">
                            {v.make} {v.model}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground">{v.plate}</p>
                        </div>
                      ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Service history
                  </p>
                  <div className="space-y-2">
                    {state.bookings
                      .filter((b) => b.customerId === detailCustomer.id)
                      .map((b) => (
                        <div
                          key={b.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">{b.serviceType}</p>
                            <p className="text-xs text-muted-foreground">{prettyDate(b.date)}</p>
                          </div>
                          <div className="text-right">
                            <StatusBadge status={b.status} />
                            <p className="mt-1 text-xs font-semibold tabular-nums">
                              {money(b.amount)}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Slide-over: vehicle detail + history */}
      <Sheet open={!!detailVehicle} onOpenChange={(o) => !o && setDetailVehicle(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {detailVehicle && (
            <>
              <SheetHeader>
                <SheetTitle>
                  {detailVehicle.make} {detailVehicle.model}
                </SheetTitle>
                <SheetDescription>
                  {detailVehicle.plate} · {detailVehicle.year}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6 px-4 pb-8">
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <Field label="Owner" value={ownerOf(detailVehicle.ownerId)} />
                  <Field label="Fuel" value={detailVehicle.fuel} />
                  <Field label="Odometer" value={`${detailVehicle.odometer.toLocaleString()} km`} />
                  <Field label="Last service" value={prettyDate(detailVehicle.lastService)} />
                </dl>
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Job history
                  </p>
                  <div className="space-y-2">
                    {state.bookings
                      .filter((b) => b.vehicleId === detailVehicle.id)
                      .map((b) => (
                        <div
                          key={b.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">{b.serviceType}</p>
                            <p className="text-xs text-muted-foreground">
                              {prettyDate(b.date)} · {b.mechanic}
                            </p>
                          </div>
                          <StatusBadge status={b.status} />
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this record?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the record from the workspace. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={remove}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function Field({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : undefined}>
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 capitalize">{value}</dd>
    </div>
  );
}

/* --------------------------------- modals --------------------------------- */

function AddCustomerDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next["name"] = "Enter the full name (3+ characters).";
    if (form.phone.trim().length < 7) next["phone"] = "Enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next["email"] = "Enter a valid email.";
    if (form.address.trim().length < 4) next["address"] = "Enter an address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    actions.addCustomer(form);
    toast.success(`${form.name} added to customers`);
    setForm({ name: "", phone: "", email: "", address: "" });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" /> Add Customer
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add customer</DialogTitle>
          <DialogDescription>Create a new owner record for the workshop.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4" noValidate>
          {(
            [
              ["name", "Full name", "Jane Doe"],
              ["phone", "Phone", "+1 555 010 2020"],
              ["email", "Email", "jane@mail.com"],
              ["address", "Address", "24 Workshop Lane"],
            ] as const
          ).map(([key, label, ph]) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={key}>{label}</Label>
              <Input
                id={key}
                value={form[key]}
                placeholder={ph}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                aria-invalid={!!errors[key]}
              />
              {errors[key] && <p className="text-xs font-medium text-destructive">{errors[key]}</p>}
            </div>
          ))}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save customer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function AddVehicleDialog() {
  const { customers } = useAppState();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    plate: "",
    make: "",
    model: "",
    year: "2024",
    ownerId: "",
    fuel: "Petrol",
    odometer: "0",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.plate.trim().length < 4) next["plate"] = "Enter the registration plate.";
    if (form.make.trim().length < 2) next["make"] = "Enter the make.";
    if (form.model.trim().length < 1) next["model"] = "Enter the model.";
    if (!form.ownerId) next["ownerId"] = "Select the owner.";
    setErrors(next);
    if (Object.keys(next).length) return;
    actions.addVehicle({
      plate: form.plate,
      make: form.make,
      model: form.model,
      year: Number(form.year) || 2024,
      ownerId: form.ownerId,
      fuel: form.fuel as Vehicle["fuel"],
      odometer: Number(form.odometer) || 0,
    });
    toast.success(`${form.plate} registered`);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" /> Add Vehicle
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add vehicle</DialogTitle>
          <DialogDescription>Register a vehicle against an existing customer.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="plate">Plate no</Label>
              <Input
                id="plate"
                value={form.plate}
                placeholder="KA 05 AB 1234"
                onChange={(e) => setForm({ ...form, plate: e.target.value })}
                aria-invalid={!!errors["plate"]}
              />
              {errors["plate"] && <p className="text-xs font-medium text-destructive">{errors["plate"]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                type="number"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="make">Make</Label>
              <Input
                id="make"
                value={form.make}
                placeholder="Toyota"
                onChange={(e) => setForm({ ...form, make: e.target.value })}
                aria-invalid={!!errors["make"]}
              />
              {errors["make"] && <p className="text-xs font-medium text-destructive">{errors["make"]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <Input
                id="model"
                value={form.model}
                placeholder="Corolla"
                onChange={(e) => setForm({ ...form, model: e.target.value })}
                aria-invalid={!!errors["model"]}
              />
              {errors["model"] && <p className="text-xs font-medium text-destructive">{errors["model"]}</p>}
            </div>
            <div className="space-y-2">
              <Label>Owner</Label>
              <Select
                value={form.ownerId}
                onValueChange={(v) => setForm({ ...form, ownerId: v })}
              >
                <SelectTrigger aria-invalid={!!errors["ownerId"]}>
                  <SelectValue placeholder="Select customer" />
                </SelectTrigger>
                <SelectContent>
                  {customers.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors["ownerId"] && (
                <p className="text-xs font-medium text-destructive">{errors["ownerId"]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Fuel type</Label>
              <Select value={form.fuel} onValueChange={(v) => setForm({ ...form, fuel: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Petrol", "Diesel", "Electric", "Hybrid"].map((f) => (
                    <SelectItem key={f} value={f}>
                      {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save vehicle</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
