import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, CheckCircle2, Circle, Clock, Search, Trash2 } from "lucide-react";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { MECHANICS, SERVICE_TYPES, type Booking } from "@/lib/mock-data";
import { actions, money, prettyDate, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_shell/bookings")({
  head: () => ({
    meta: [
      { title: "Service Bookings · AutoServe" },
      {
        name: "description",
        content:
          "Create and track service bookings from intake to handover with mechanic assignment and status timelines.",
      },
      { property: "og:title", content: "Service Bookings · AutoServe" },
      {
        property: "og:description",
        content: "Filter bookings by status, assign mechanics and follow each job's progress.",
      },
    ],
  }),
  component: BookingsPage,
});

const FILTERS = ["all", "pending", "in-progress", "completed", "cancelled"] as const;
const TIMELINE = ["Booked", "Vehicle received", "Work in progress", "Quality check", "Handover"];

function BookingsPage() {
  const state = useAppState();
  const loading = useFakeLoading();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [detail, setDetail] = useState<Booking | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const rows = filter === "all" ? state.bookings : state.bookings.filter((b) => b.status === filter);
  const t = useTableData<Booking>(rows, (b) => `${b.id} ${b.serviceType} ${b.mechanic}`);

  const nameOf = (id: string) => state.customers.find((c) => c.id === id)?.name ?? "—";
  const plateOf = (id: string) => state.vehicles.find((v) => v.id === id)?.plate ?? "—";
  const count = (s: (typeof FILTERS)[number]) =>
    s === "all" ? state.bookings.length : state.bookings.filter((b) => b.status === s).length;

  const stageIndex = (b: Booking) =>
    b.status === "completed" ? 4 : b.status === "in-progress" ? 2 : b.status === "cancelled" ? 1 : 0;

  return (
    <>
      <PageHeader
        title="Service Bookings"
        subtitle="Every job in the bay, from booked to handed over."
        action={<NewBookingDialog />}
      />

      <div className="card-surface overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
            <TabsList className="h-10 rounded-xl">
              {FILTERS.map((f) => (
                <TabsTrigger key={f} value={f} className="rounded-lg text-xs capitalize sm:text-sm">
                  {f.replace("-", " ")}
                  <span className="ml-1.5 rounded-full bg-muted px-1.5 text-[10px]">{count(f)}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={t.query}
              onChange={(e) => t.setQuery(e.target.value)}
              placeholder="Search bookings…"
              className="pl-9"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <SortHead<Booking> label="Booking" sortBy="id" state={t} />
                <SortHead<Booking> label="Customer" state={t} />
                <SortHead<Booking> label="Vehicle" state={t} className="hidden md:table-cell" />
                <SortHead<Booking> label="Service" sortBy="serviceType" state={t} className="hidden sm:table-cell" />
                <SortHead<Booking> label="Date" sortBy="date" state={t} />
                <SortHead<Booking> label="Mechanic" sortBy="mechanic" state={t} className="hidden lg:table-cell" />
                <SortHead<Booking> label="Status" sortBy="status" state={t} />
                <SortHead<Booking> label="Amount" sortBy="amount" state={t} className="text-right" />
                <SortHead<Booking> label="" state={t} className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <SkeletonRows cols={9} />
              ) : t.rows.length === 0 ? (
                <EmptyRow colSpan={9} message="No bookings in this view yet." />
              ) : (
                t.rows.map((b) => (
                  <TableRow
                    key={b.id}
                    onClick={() => setDetail(b)}
                    className="cursor-pointer transition-colors hover:bg-muted/50"
                  >
                    <TableCell className="font-mono text-xs font-semibold">{b.id}</TableCell>
                    <TableCell className="font-medium">{nameOf(b.customerId)}</TableCell>
                    <TableCell className="hidden font-mono text-xs md:table-cell">
                      {plateOf(b.vehicleId)}
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">
                      {b.serviceType}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{prettyDate(b.date)}</TableCell>
                    <TableCell className="hidden lg:table-cell">{b.mechanic}</TableCell>
                    <TableCell>
                      <StatusBadge status={b.status} />
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {money(b.amount)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Delete booking"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmId(b.id);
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
        <TablePager page={t.page} pageCount={t.pageCount} total={t.total} setPage={t.setPage} />
      </div>

      {/* Booking detail with progress timeline */}
      <Sheet open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {detail && (
            <>
              <SheetHeader>
                <SheetTitle>{detail.serviceType}</SheetTitle>
                <SheetDescription>
                  {detail.id} · {prettyDate(detail.date)}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6 px-4 pb-8">
                <div className="flex items-center justify-between rounded-xl border border-border p-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Total</p>
                    <p className="font-display text-2xl font-bold">{money(detail.amount)}</p>
                  </div>
                  <StatusBadge status={detail.status} />
                </div>

                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                      Customer
                    </dt>
                    <dd className="mt-1">{nameOf(detail.customerId)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                      Vehicle
                    </dt>
                    <dd className="mt-1 font-mono text-xs">{plateOf(detail.vehicleId)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                      Mechanic
                    </dt>
                    <dd className="mt-1">{detail.mechanic}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">Bay</dt>
                    <dd className="mt-1">Bay 03</dd>
                  </div>
                </dl>

                {detail.notes && (
                  <p className="rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground">
                    {detail.notes}
                  </p>
                )}

                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Progress
                  </p>
                  <ol className="space-y-0">
                    {TIMELINE.map((step, i) => {
                      const done = i <= stageIndex(detail);
                      const current = i === stageIndex(detail);
                      return (
                        <li key={step} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            {done ? (
                              <CheckCircle2
                                className={cn(
                                  "size-5",
                                  current ? "text-info" : "text-success",
                                )}
                              />
                            ) : (
                              <Circle className="size-5 text-muted-foreground/40" />
                            )}
                            {i < TIMELINE.length - 1 && (
                              <span
                                className={cn(
                                  "my-1 w-px flex-1",
                                  done ? "bg-success/40" : "bg-border",
                                )}
                              />
                            )}
                          </div>
                          <div className="pb-5">
                            <p
                              className={cn(
                                "text-sm font-medium",
                                !done && "text-muted-foreground",
                              )}
                            >
                              {step}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {done ? prettyDate(detail.date) : "Awaiting"}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="space-y-2">
                  <Label>Update status</Label>
                  <Select
                    value={detail.status}
                    onValueChange={(v) => {
                      actions.updateBookingStatus(detail.id, v as Booking["status"]);
                      setDetail({ ...detail, status: v as Booking["status"] });
                      toast.success(`${detail.id} marked ${v.replace("-", " ")}`);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["pending", "in-progress", "completed", "cancelled"].map((s) => (
                        <SelectItem key={s} value={s} className="capitalize">
                          {s.replace("-", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!confirmId} onOpenChange={(o) => !o && setConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel and delete this booking?</AlertDialogTitle>
            <AlertDialogDescription>
              The job will be removed from the schedule. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep booking</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (confirmId) actions.deleteBooking(confirmId);
                toast.success("Booking deleted");
                setConfirmId(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function NewBookingDialog() {
  const { customers, vehicles } = useAppState();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    customerId: "",
    vehicleId: "",
    serviceType: "",
    date: new Date().toISOString().slice(0, 10),
    mechanic: "",
    amount: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const ownerVehicles = vehicles.filter((v) => !form.customerId || v.ownerId === form.customerId);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.customerId) next["customerId"] = "Select a customer.";
    if (!form.vehicleId) next["vehicleId"] = "Select a vehicle.";
    if (!form.serviceType) next["serviceType"] = "Select a service type.";
    if (!form.mechanic) next["mechanic"] = "Assign a mechanic.";
    if (!form.date) next["date"] = "Pick a service date.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const id = actions.addBooking({
      customerId: form.customerId,
      vehicleId: form.vehicleId,
      serviceType: form.serviceType,
      date: form.date,
      mechanic: form.mechanic,
      amount: Number(form.amount) || 0,
      notes: form.notes,
    });
    toast.success(`Booking ${id} created`, { description: `${form.serviceType} · ${form.mechanic}` });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg">
          <CalendarPlus className="size-4" /> New Booking
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New service booking</DialogTitle>
          <DialogDescription>Schedule a job and assign it to a mechanic.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Customer</Label>
              <Select
                value={form.customerId}
                onValueChange={(v) => setForm({ ...form, customerId: v, vehicleId: "" })}
              >
                <SelectTrigger aria-invalid={!!errors["customerId"]}>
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
              {errors["customerId"] && (
                <p className="text-xs font-medium text-destructive">{errors["customerId"]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Vehicle</Label>
              <Select
                value={form.vehicleId}
                onValueChange={(v) => setForm({ ...form, vehicleId: v })}
              >
                <SelectTrigger aria-invalid={!!errors["vehicleId"]}>
                  <SelectValue placeholder="Select vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {ownerVehicles.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.plate} — {v.make} {v.model}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors["vehicleId"] && (
                <p className="text-xs font-medium text-destructive">{errors["vehicleId"]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Service type</Label>
              <Select
                value={form.serviceType}
                onValueChange={(v) => setForm({ ...form, serviceType: v })}
              >
                <SelectTrigger aria-invalid={!!errors["serviceType"]}>
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_TYPES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors["serviceType"] && (
                <p className="text-xs font-medium text-destructive">{errors["serviceType"]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Mechanic</Label>
              <Select value={form.mechanic} onValueChange={(v) => setForm({ ...form, mechanic: v })}>
                <SelectTrigger aria-invalid={!!errors["mechanic"]}>
                  <SelectValue placeholder="Assign mechanic" />
                </SelectTrigger>
                <SelectContent>
                  {MECHANICS.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors["mechanic"] && (
                <p className="text-xs font-medium text-destructive">{errors["mechanic"]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">
                <Clock className="mr-1 inline size-3.5" /> Service date
              </Label>
              <Input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                aria-invalid={!!errors["date"]}
              />
              {errors["date"] && (
                <p className="text-xs font-medium text-destructive">{errors["date"]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Estimate (USD)</Label>
              <Input
                id="amount"
                type="number"
                value={form.amount}
                placeholder="250"
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={form.notes}
              placeholder="Customer complaint, requested parts…"
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create booking</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
