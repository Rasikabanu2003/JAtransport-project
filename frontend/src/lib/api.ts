export interface Car {
  id: string;
  model: string;
  plateNumber: string;
  seats: number;
  photoUrl: string;
  status: string;
  pricePerDay: number;
  pricePerKm?: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  licensePhotoUrl: string;
  status: string;
  pricePerDay: number;
}

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceType: string;
  carId?: string | null;
  driverId?: string | null;
  pickupLocation: string;
  dropLocation: string;
  startDate: string;
  endDate: string;
  estimatedPrice: number;
  status: string;
  createdAt: string;
}

const FLEET_API = "http://localhost:5140/api";
const BOOKING_API = "http://localhost:5141/api";

export async function fetchCars(startDate?: string, endDate?: string): Promise<Car[]> {
  let url = `${FLEET_API}/cars`;
  if (startDate && endDate) {
    url += `?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch cars: ${res.statusText}`);
  return await res.json();
}

export async function createCar(car: Omit<Car, "id">): Promise<Car> {
  const newCar = { ...car, id: crypto.randomUUID() };
  const res = await fetch(`${FLEET_API}/cars`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCar)
  });
  if (!res.ok) throw new Error(`Failed to create car: ${res.statusText}`);
  return await res.json();
}

export async function fetchDrivers(startDate?: string, endDate?: string): Promise<Driver[]> {
  let url = `${FLEET_API}/drivers`;
  if (startDate && endDate) {
    url += `?startDate=${encodeURIComponent(startDate)}&endDate=${encodeURIComponent(endDate)}`;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch drivers: ${res.statusText}`);
  return await res.json();
}

export async function createDriver(driver: Omit<Driver, "id">): Promise<Driver> {
  const newDriver = { ...driver, id: crypto.randomUUID() };
  const res = await fetch(`${FLEET_API}/drivers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newDriver)
  });
  if (!res.ok) throw new Error(`Failed to create driver: ${res.statusText}`);
  return await res.json();
}

export async function fetchBookings(customerPhone?: string, status?: string): Promise<Booking[]> {
  let url = `${BOOKING_API}/bookings`;
  const params = [];
  if (customerPhone) params.push(`customerPhone=${encodeURIComponent(customerPhone)}`);
  if (status) params.push(`status=${encodeURIComponent(status)}`);
  if (params.length) url += `?${params.join("&")}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch bookings: ${res.statusText}`);
  return await res.json();
}

export async function createBooking(booking: Omit<Booking, "id" | "status" | "createdAt" | "estimatedPrice">): Promise<Booking> {
  const start = new Date(booking.startDate);
  const end = new Date(booking.endDate);
  let days = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
  if (days < 1) days = 1;

  let totalDaily = 0;
  if (booking.carId) {
    const car = await fetchCars().then(cars => cars.find(c => c.id === booking.carId));
    if (car) totalDaily += car.pricePerDay;
  }
  if (booking.driverId) {
    const driver = await fetchDrivers().then(drivers => drivers.find(d => d.id === booking.driverId));
    if (driver) totalDaily += driver.pricePerDay;
  }
  if (totalDaily === 0) totalDaily = 75;

  const newBooking: Booking = {
    ...booking,
    id: crypto.randomUUID(),
    status: "Pending",
    createdAt: new Date().toISOString(),
    estimatedPrice: totalDaily * days
  };

  const res = await fetch(`${BOOKING_API}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newBooking)
  });
  if (!res.ok) throw new Error(`Failed to create booking: ${res.statusText}`);
  return await res.json();
}

export async function updateBookingStatus(id: string, status: string): Promise<void> {
  const res = await fetch(`${BOOKING_API}/bookings/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error(`Failed to update booking status: ${res.statusText}`);
}

export async function assignBooking(id: string, carId: string | null, driverId: string | null): Promise<void> {
  const res = await fetch(`${BOOKING_API}/bookings/${id}/assign`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ carId, driverId })
  });
  if (!res.ok) throw new Error(`Failed to assign booking: ${res.statusText}`);
}
