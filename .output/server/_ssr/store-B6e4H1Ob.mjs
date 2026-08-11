import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-B6e4H1Ob.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var MECHANICS = [
	"Ravi Kumar",
	"Dana Whitfield",
	"Marcus Reyes",
	"Aisha Nandy",
	"Tom Halvorsen"
];
var SERVICE_TYPES = [
	"Full Service",
	"Oil Change",
	"Brake Repair",
	"AC Service",
	"Tyre Replacement",
	"Battery Replacement",
	"Engine Diagnostics",
	"Wheel Alignment"
];
var customers = [
	{
		id: "C-1001",
		name: "Aarav Sharma",
		phone: "+91 98450 11223",
		email: "aarav.sharma@mail.com",
		address: "12 Nehru Road, Bengaluru",
		lastVisit: "2026-07-28",
		status: "active",
		joined: "2024-02-14"
	},
	{
		id: "C-1002",
		name: "Elena Fischer",
		phone: "+49 151 2233445",
		email: "elena.fischer@mail.com",
		address: "88 Lindenstrasse, Berlin",
		lastVisit: "2026-08-02",
		status: "active",
		joined: "2024-05-09"
	},
	{
		id: "C-1003",
		name: "Marcus Chen",
		phone: "+1 415 220 8899",
		email: "m.chen@mail.com",
		address: "440 Folsom St, San Francisco",
		lastVisit: "2026-06-19",
		status: "active",
		joined: "2023-11-21"
	},
	{
		id: "C-1004",
		name: "Priya Nair",
		phone: "+91 99001 55442",
		email: "priya.nair@mail.com",
		address: "5 Marine Drive, Kochi",
		lastVisit: "2026-07-11",
		status: "active",
		joined: "2024-08-30"
	},
	{
		id: "C-1005",
		name: "Samuel Okoro",
		phone: "+234 802 337 1180",
		email: "s.okoro@mail.com",
		address: "19 Awolowo Way, Lagos",
		lastVisit: "2026-03-04",
		status: "inactive",
		joined: "2023-04-02"
	},
	{
		id: "C-1006",
		name: "Lucia Moretti",
		phone: "+39 340 998 2211",
		email: "lucia.moretti@mail.com",
		address: "7 Via Roma, Milano",
		lastVisit: "2026-08-05",
		status: "active",
		joined: "2025-01-17"
	},
	{
		id: "C-1007",
		name: "Kenji Watanabe",
		phone: "+81 90 4455 1122",
		email: "kenji.w@mail.com",
		address: "3-2 Shibuya, Tokyo",
		lastVisit: "2026-07-22",
		status: "active",
		joined: "2024-09-12"
	},
	{
		id: "C-1008",
		name: "Sofia Alvarez",
		phone: "+34 622 118 903",
		email: "sofia.alvarez@mail.com",
		address: "24 Gran Via, Madrid",
		lastVisit: "2026-05-30",
		status: "active",
		joined: "2025-03-25"
	},
	{
		id: "C-1009",
		name: "David Mbeki",
		phone: "+27 82 664 2210",
		email: "d.mbeki@mail.com",
		address: "51 Long St, Cape Town",
		lastVisit: "2026-02-16",
		status: "inactive",
		joined: "2023-07-19"
	},
	{
		id: "C-1010",
		name: "Hannah Lindqvist",
		phone: "+46 70 221 8845",
		email: "hannah.l@mail.com",
		address: "9 Sveavagen, Stockholm",
		lastVisit: "2026-08-06",
		status: "active",
		joined: "2025-06-08"
	},
	{
		id: "C-1011",
		name: "Omar Haddad",
		phone: "+971 50 771 2299",
		email: "omar.haddad@mail.com",
		address: "Jumeirah 2, Dubai",
		lastVisit: "2026-07-01",
		status: "active",
		joined: "2024-12-03"
	},
	{
		id: "C-1012",
		name: "Grace Bennett",
		phone: "+44 7700 991 224",
		email: "grace.bennett@mail.com",
		address: "16 Camden High St, London",
		lastVisit: "2026-06-27",
		status: "active",
		joined: "2025-02-11"
	}
];
var vehicles = [
	{
		id: "V-2001",
		plate: "KA 05 MJ 4412",
		make: "Toyota",
		model: "Fortuner",
		year: 2022,
		ownerId: "C-1001",
		fuel: "Diesel",
		odometer: 48210,
		lastService: "2026-07-28"
	},
	{
		id: "V-2002",
		plate: "B AB 2291",
		make: "Volkswagen",
		model: "Golf GTI",
		year: 2021,
		ownerId: "C-1002",
		fuel: "Petrol",
		odometer: 31980,
		lastService: "2026-08-02"
	},
	{
		id: "V-2003",
		plate: "8ZKD119",
		make: "Tesla",
		model: "Model 3",
		year: 2024,
		ownerId: "C-1003",
		fuel: "Electric",
		odometer: 15420,
		lastService: "2026-06-19"
	},
	{
		id: "V-2004",
		plate: "KL 07 CH 9087",
		make: "Hyundai",
		model: "Creta",
		year: 2023,
		ownerId: "C-1004",
		fuel: "Petrol",
		odometer: 22750,
		lastService: "2026-07-11"
	},
	{
		id: "V-2005",
		plate: "LAG 442 KJ",
		make: "Ford",
		model: "Ranger",
		year: 2019,
		ownerId: "C-1005",
		fuel: "Diesel",
		odometer: 96400,
		lastService: "2026-03-04"
	},
	{
		id: "V-2006",
		plate: "MI 552 TZ",
		make: "Fiat",
		model: "500e",
		year: 2023,
		ownerId: "C-1006",
		fuel: "Electric",
		odometer: 12310,
		lastService: "2026-08-05"
	},
	{
		id: "V-2007",
		plate: "品 3302",
		make: "Honda",
		model: "Civic",
		year: 2020,
		ownerId: "C-1007",
		fuel: "Hybrid",
		odometer: 58900,
		lastService: "2026-07-22"
	},
	{
		id: "V-2008",
		plate: "4471 KMD",
		make: "Seat",
		model: "Leon",
		year: 2018,
		ownerId: "C-1008",
		fuel: "Diesel",
		odometer: 112400,
		lastService: "2026-05-30"
	},
	{
		id: "V-2009",
		plate: "CA 771 992",
		make: "Isuzu",
		model: "D-Max",
		year: 2017,
		ownerId: "C-1009",
		fuel: "Diesel",
		odometer: 148900,
		lastService: "2026-02-16"
	},
	{
		id: "V-2010",
		plate: "STO 991 A",
		make: "Volvo",
		model: "XC60",
		year: 2024,
		ownerId: "C-1010",
		fuel: "Hybrid",
		odometer: 9800,
		lastService: "2026-08-06"
	},
	{
		id: "V-2011",
		plate: "DXB A 77219",
		make: "Nissan",
		model: "Patrol",
		year: 2022,
		ownerId: "C-1011",
		fuel: "Petrol",
		odometer: 41200,
		lastService: "2026-07-01"
	},
	{
		id: "V-2012",
		plate: "LD21 KZC",
		make: "Mini",
		model: "Cooper S",
		year: 2021,
		ownerId: "C-1012",
		fuel: "Petrol",
		odometer: 27650,
		lastService: "2026-06-27"
	},
	{
		id: "V-2013",
		plate: "KA 03 HH 2210",
		make: "Maruti",
		model: "Swift",
		year: 2020,
		ownerId: "C-1001",
		fuel: "Petrol",
		odometer: 61300,
		lastService: "2026-04-18"
	}
];
var bookings = [
	{
		id: "B-3051",
		customerId: "C-1010",
		vehicleId: "V-2010",
		serviceType: "Full Service",
		date: "2026-08-08",
		mechanic: "Ravi Kumar",
		status: "in-progress",
		amount: 420,
		notes: "Customer reports faint rattle at low speed."
	},
	{
		id: "B-3050",
		customerId: "C-1006",
		vehicleId: "V-2006",
		serviceType: "Battery Replacement",
		date: "2026-08-07",
		mechanic: "Aisha Nandy",
		status: "pending",
		amount: 310
	},
	{
		id: "B-3049",
		customerId: "C-1002",
		vehicleId: "V-2002",
		serviceType: "Brake Repair",
		date: "2026-08-06",
		mechanic: "Marcus Reyes",
		status: "in-progress",
		amount: 540
	},
	{
		id: "B-3048",
		customerId: "C-1011",
		vehicleId: "V-2011",
		serviceType: "AC Service",
		date: "2026-08-05",
		mechanic: "Tom Halvorsen",
		status: "completed",
		amount: 190
	},
	{
		id: "B-3047",
		customerId: "C-1001",
		vehicleId: "V-2001",
		serviceType: "Oil Change",
		date: "2026-08-04",
		mechanic: "Ravi Kumar",
		status: "completed",
		amount: 145
	},
	{
		id: "B-3046",
		customerId: "C-1007",
		vehicleId: "V-2007",
		serviceType: "Wheel Alignment",
		date: "2026-08-03",
		mechanic: "Dana Whitfield",
		status: "completed",
		amount: 95
	},
	{
		id: "B-3045",
		customerId: "C-1012",
		vehicleId: "V-2012",
		serviceType: "Engine Diagnostics",
		date: "2026-08-01",
		mechanic: "Marcus Reyes",
		status: "cancelled",
		amount: 0
	},
	{
		id: "B-3044",
		customerId: "C-1004",
		vehicleId: "V-2004",
		serviceType: "Tyre Replacement",
		date: "2026-07-30",
		mechanic: "Aisha Nandy",
		status: "completed",
		amount: 680
	},
	{
		id: "B-3043",
		customerId: "C-1003",
		vehicleId: "V-2003",
		serviceType: "Engine Diagnostics",
		date: "2026-07-28",
		mechanic: "Dana Whitfield",
		status: "completed",
		amount: 260
	},
	{
		id: "B-3042",
		customerId: "C-1008",
		vehicleId: "V-2008",
		serviceType: "Full Service",
		date: "2026-07-25",
		mechanic: "Ravi Kumar",
		status: "completed",
		amount: 505
	},
	{
		id: "B-3041",
		customerId: "C-1005",
		vehicleId: "V-2005",
		serviceType: "Brake Repair",
		date: "2026-07-21",
		mechanic: "Tom Halvorsen",
		status: "cancelled",
		amount: 0
	},
	{
		id: "B-3040",
		customerId: "C-1009",
		vehicleId: "V-2009",
		serviceType: "Oil Change",
		date: "2026-07-18",
		mechanic: "Marcus Reyes",
		status: "completed",
		amount: 130
	},
	{
		id: "B-3039",
		customerId: "C-1001",
		vehicleId: "V-2013",
		serviceType: "AC Service",
		date: "2026-07-15",
		mechanic: "Aisha Nandy",
		status: "completed",
		amount: 210
	},
	{
		id: "B-3038",
		customerId: "C-1012",
		vehicleId: "V-2012",
		serviceType: "Oil Change",
		date: "2026-07-10",
		mechanic: "Dana Whitfield",
		status: "pending",
		amount: 140
	}
];
var parts = [
	{
		id: "P-01",
		name: "Synthetic Engine Oil 5W-30 (4L)",
		sku: "OIL-5W30-4",
		category: "Lubricants",
		stock: 42,
		reorderLevel: 15,
		price: 38
	},
	{
		id: "P-02",
		name: "Ceramic Brake Pad Set",
		sku: "BRK-CER-01",
		category: "Braking",
		stock: 6,
		reorderLevel: 10,
		price: 89
	},
	{
		id: "P-03",
		name: "Cabin Air Filter",
		sku: "FLT-CAB-22",
		category: "Filters",
		stock: 24,
		reorderLevel: 12,
		price: 21
	},
	{
		id: "P-04",
		name: "AGM Battery 60Ah",
		sku: "BAT-AGM-60",
		category: "Electrical",
		stock: 3,
		reorderLevel: 6,
		price: 165
	},
	{
		id: "P-05",
		name: "All-Season Tyre 205/55 R16",
		sku: "TYR-2055516",
		category: "Tyres",
		stock: 18,
		reorderLevel: 8,
		price: 112
	},
	{
		id: "P-06",
		name: "Iridium Spark Plug",
		sku: "SPK-IRD-04",
		category: "Ignition",
		stock: 0,
		reorderLevel: 20,
		price: 14
	},
	{
		id: "P-07",
		name: "Coolant Concentrate (5L)",
		sku: "CLT-CON-5",
		category: "Fluids",
		stock: 31,
		reorderLevel: 10,
		price: 27
	},
	{
		id: "P-08",
		name: "Wiper Blade Pair 24\"",
		sku: "WPR-24-PR",
		category: "Exterior",
		stock: 9,
		reorderLevel: 10,
		price: 19
	},
	{
		id: "P-09",
		name: "Oil Filter Cartridge",
		sku: "FLT-OIL-08",
		category: "Filters",
		stock: 56,
		reorderLevel: 20,
		price: 11
	},
	{
		id: "P-10",
		name: "Timing Belt Kit",
		sku: "TMB-KIT-03",
		category: "Engine",
		stock: 4,
		reorderLevel: 5,
		price: 210
	},
	{
		id: "P-11",
		name: "AC Refrigerant R1234yf",
		sku: "AC-R1234-1",
		category: "HVAC",
		stock: 12,
		reorderLevel: 6,
		price: 74
	},
	{
		id: "P-12",
		name: "Alloy Wheel Bolt Set",
		sku: "WHL-BLT-20",
		category: "Wheels",
		stock: 27,
		reorderLevel: 10,
		price: 33
	}
];
var invoices = [
	{
		id: "INV-9012",
		customerId: "C-1011",
		bookingId: "B-3048",
		issued: "2026-08-05",
		due: "2026-08-19",
		amount: 190,
		tax: 34.2,
		payment: "paid",
		method: "Card"
	},
	{
		id: "INV-9011",
		customerId: "C-1001",
		bookingId: "B-3047",
		issued: "2026-08-04",
		due: "2026-08-18",
		amount: 145,
		tax: 26.1,
		payment: "paid",
		method: "UPI"
	},
	{
		id: "INV-9010",
		customerId: "C-1007",
		bookingId: "B-3046",
		issued: "2026-08-03",
		due: "2026-08-17",
		amount: 95,
		tax: 17.1,
		payment: "unpaid"
	},
	{
		id: "INV-9009",
		customerId: "C-1004",
		bookingId: "B-3044",
		issued: "2026-07-30",
		due: "2026-08-13",
		amount: 680,
		tax: 122.4,
		payment: "unpaid"
	},
	{
		id: "INV-9008",
		customerId: "C-1003",
		bookingId: "B-3043",
		issued: "2026-07-28",
		due: "2026-08-11",
		amount: 260,
		tax: 46.8,
		payment: "paid",
		method: "Card"
	},
	{
		id: "INV-9007",
		customerId: "C-1008",
		bookingId: "B-3042",
		issued: "2026-07-25",
		due: "2026-08-08",
		amount: 505,
		tax: 90.9,
		payment: "overdue"
	},
	{
		id: "INV-9006",
		customerId: "C-1009",
		bookingId: "B-3040",
		issued: "2026-07-18",
		due: "2026-08-01",
		amount: 130,
		tax: 23.4,
		payment: "overdue"
	},
	{
		id: "INV-9005",
		customerId: "C-1001",
		bookingId: "B-3039",
		issued: "2026-07-15",
		due: "2026-07-29",
		amount: 210,
		tax: 37.8,
		payment: "paid",
		method: "Cash"
	},
	{
		id: "INV-9004",
		customerId: "C-1002",
		bookingId: "B-3049",
		issued: "2026-07-12",
		due: "2026-07-26",
		amount: 540,
		tax: 97.2,
		payment: "paid",
		method: "Bank Transfer"
	},
	{
		id: "INV-9003",
		customerId: "C-1006",
		bookingId: "B-3050",
		issued: "2026-07-09",
		due: "2026-07-23",
		amount: 310,
		tax: 55.8,
		payment: "paid",
		method: "Card"
	},
	{
		id: "INV-9002",
		customerId: "C-1010",
		bookingId: "B-3051",
		issued: "2026-07-05",
		due: "2026-07-19",
		amount: 420,
		tax: 75.6,
		payment: "unpaid"
	},
	{
		id: "INV-9001",
		customerId: "C-1012",
		bookingId: "B-3038",
		issued: "2026-07-02",
		due: "2026-07-16",
		amount: 140,
		tax: 25.2,
		payment: "paid",
		method: "UPI"
	}
];
/** Revenue trend used by the dashboard + reports charts. */
var revenueMonthly = [
	{
		label: "Sep",
		revenue: 18400,
		services: 62
	},
	{
		label: "Oct",
		revenue: 21250,
		services: 71
	},
	{
		label: "Nov",
		revenue: 19800,
		services: 66
	},
	{
		label: "Dec",
		revenue: 26400,
		services: 88
	},
	{
		label: "Jan",
		revenue: 23100,
		services: 74
	},
	{
		label: "Feb",
		revenue: 25600,
		services: 81
	},
	{
		label: "Mar",
		revenue: 28900,
		services: 93
	},
	{
		label: "Apr",
		revenue: 27400,
		services: 86
	},
	{
		label: "May",
		revenue: 31200,
		services: 101
	},
	{
		label: "Jun",
		revenue: 29800,
		services: 96
	},
	{
		label: "Jul",
		revenue: 34600,
		services: 112
	},
	{
		label: "Aug",
		revenue: 36850,
		services: 118
	}
];
var revenueWeekly = [
	{
		label: "Mon",
		revenue: 1240,
		services: 5
	},
	{
		label: "Tue",
		revenue: 2180,
		services: 8
	},
	{
		label: "Wed",
		revenue: 1890,
		services: 6
	},
	{
		label: "Thu",
		revenue: 2640,
		services: 9
	},
	{
		label: "Fri",
		revenue: 3120,
		services: 12
	},
	{
		label: "Sat",
		revenue: 3860,
		services: 14
	},
	{
		label: "Sun",
		revenue: 1420,
		services: 4
	}
];
var revenueYearly = [
	{
		label: "2021",
		revenue: 148e3,
		services: 520
	},
	{
		label: "2022",
		revenue: 186400,
		services: 638
	},
	{
		label: "2023",
		revenue: 214900,
		services: 742
	},
	{
		label: "2024",
		revenue: 268300,
		services: 891
	},
	{
		label: "2025",
		revenue: 302750,
		services: 1024
	},
	{
		label: "2026",
		revenue: 343500,
		services: 1148
	}
];
var notifications = [
	{
		id: "n1",
		title: "Booking B-3051 moved to In Progress",
		time: "4 min ago",
		tone: "info"
	},
	{
		id: "n2",
		title: "Iridium Spark Plug is out of stock",
		time: "38 min ago",
		tone: "warn"
	},
	{
		id: "n3",
		title: "Payment received for INV-9012",
		time: "2 hours ago",
		tone: "success"
	},
	{
		id: "n4",
		title: "INV-9006 is overdue by 7 days",
		time: "Yesterday",
		tone: "danger"
	}
];
/**
* Tiny in-memory store (no backend). Mutations notify subscribers so every
* page re-renders with the same data. Good enough for a demo/college project.
*/
var state = {
	customers: [...customers],
	vehicles: [...vehicles],
	bookings: [...bookings],
	parts: [...parts],
	invoices: [...invoices]
};
var listeners = /* @__PURE__ */ new Set();
function set(updater) {
	state = updater(state);
	listeners.forEach((l) => l());
}
function subscribe(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
var getSnapshot = () => state;
/** Subscribe a component to the whole store. */
function useAppState() {
	return (0, import_react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
}
var nextId = (prefix, existing) => `${prefix}-${existing.length + 1 + Math.floor(Math.random() * 90 + 10)}`;
var actions = {
	addCustomer(input) {
		const id = nextId("C", state.customers.map((c) => c.id));
		const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		set((s) => ({
			...s,
			customers: [{
				...input,
				id,
				status: "active",
				lastVisit: today,
				joined: today
			}, ...s.customers]
		}));
		return id;
	},
	deleteCustomer(id) {
		set((s) => ({
			...s,
			customers: s.customers.filter((c) => c.id !== id)
		}));
	},
	addVehicle(input) {
		const id = nextId("V", state.vehicles.map((v) => v.id));
		set((s) => ({
			...s,
			vehicles: [{
				...input,
				id,
				lastService: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
			}, ...s.vehicles]
		}));
		return id;
	},
	deleteVehicle(id) {
		set((s) => ({
			...s,
			vehicles: s.vehicles.filter((v) => v.id !== id)
		}));
	},
	addBooking(input) {
		const id = nextId("B", state.bookings.map((b) => b.id));
		set((s) => ({
			...s,
			bookings: [{
				...input,
				id,
				status: "pending"
			}, ...s.bookings]
		}));
		return id;
	},
	updateBookingStatus(id, status) {
		set((s) => ({
			...s,
			bookings: s.bookings.map((b) => b.id === id ? {
				...b,
				status
			} : b)
		}));
	},
	deleteBooking(id) {
		set((s) => ({
			...s,
			bookings: s.bookings.filter((b) => b.id !== id)
		}));
	},
	addPart(input) {
		const id = nextId("P", state.parts.map((p) => p.id));
		set((s) => ({
			...s,
			parts: [{
				...input,
				id
			}, ...s.parts]
		}));
		return id;
	},
	deletePart(id) {
		set((s) => ({
			...s,
			parts: s.parts.filter((p) => p.id !== id)
		}));
	},
	recordPayment(id, method) {
		set((s) => ({
			...s,
			invoices: s.invoices.map((i) => i.id === id ? {
				...i,
				payment: "paid",
				method
			} : i)
		}));
	}
};
var partStatus = (p) => p.stock === 0 ? "out-of-stock" : p.stock <= p.reorderLevel ? "low-stock" : "in-stock";
var money = (n) => n.toLocaleString("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0
});
var money2 = (n) => n.toLocaleString("en-US", {
	style: "currency",
	currency: "USD",
	minimumFractionDigits: 2
});
var prettyDate = (iso) => new Date(iso).toLocaleDateString("en-US", {
	day: "2-digit",
	month: "short",
	year: "numeric"
});
//#endregion
export { money2 as a, prettyDate as c, revenueYearly as d, useAppState as f, money as i, revenueMonthly as l, SERVICE_TYPES as n, notifications as o, actions as r, partStatus as s, MECHANICS as t, revenueWeekly as u };
