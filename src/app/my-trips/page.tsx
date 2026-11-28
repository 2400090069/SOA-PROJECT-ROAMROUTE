
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CalendarDays, MapPin, Wallet, Hotel, Bus, Utensils,
  Ticket, Plus, Save, CheckCircle2, Circle, Trash2,
  ArrowRight, Plane, PiggyBank
} from 'lucide-react';
import { findDestination } from '@/lib/destinations';

const OLD_KEY = 'ps030-trip-v1';
const SAVED_KEY = 'ps030-saved-trips-v1';

type Expenses = {
  hotel: number;
  transport: number;
  food: number;
  activities: number;
  other: number;
};

type Trip = {
  id: string;
  name: string;
  destinations: string[];
  startDate: string;
  endDate: string;
  budget: number;
  expenses: Expenses;
  tasks: { id: string; title: string; done: boolean }[];
  createdAt: string;
};

const emptyExpenses: Expenses = {
  hotel: 0,
  transport: 0,
  food: 0,
  activities: 0,
  other: 0,
};

const defaultTasks = [
  'Confirm hotel bookings',
  'Arrange transportation',
  'Plan food and dining',
  'Check sightseeing activities',
];

function createTrip(ids: string[]): Trip {
  const places = ids.map(findDestination).filter(Boolean);
  return {
    id: `trip-${Date.now()}`,
    name: places.length ? `${places[0]!.name} Getaway` : 'My Travel Plan',
    destinations: ids,
    startDate: '',
    endDate: '',
    budget: 0,
    expenses: { ...emptyExpenses },
    tasks: defaultTasks.map((title, i) => ({
      id: String(i + 1),
      title,
      done: false,
    })),
    createdAt: new Date().toISOString(),
  };
}

export default function MyTripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [activeTab, setActiveTab] = useState('All Trips');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SAVED_KEY);
      let saved: Trip[] = stored ? JSON.parse(stored) : [];

      if (!Array.isArray(saved)) saved = [];

      // Bring the existing Phase 2 planner itinerary into this page.
      if (saved.length === 0) {
        const old = localStorage.getItem(OLD_KEY);
        const ids = old ? JSON.parse(old) : [];
        if (Array.isArray(ids) && ids.length > 0) {
          saved = [createTrip(ids.filter(
            (id): id is string => typeof id === 'string' && !!findDestination(id)
          ))];
        }
      }

      setTrips(saved);
    } catch {
      setTrips([]);
    }
    setReady(true);
  }, []);

  function persist(next: Trip[]) {
    setTrips(next);
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  }

  function updateTrip(id: string, changes: Partial<Trip>) {
    persist(trips.map(t => t.id === id ? { ...t, ...changes } : t));
  }

  function updateExpense(id: string, key: keyof Expenses, value: number) {
    const trip = trips.find(t => t.id === id);
    if (!trip) return;
    updateTrip(id, {
      expenses: { ...trip.expenses, [key]: Math.max(0, value) },
    });
  }

  function toggleTask(trip: Trip, taskId: string) {
    updateTrip(trip.id, {
      tasks: trip.tasks.map(task =>
        task.id === taskId ? { ...task, done: !task.done } : task
      ),
    });
  }

  function addCurrentItinerary() {
    const old = localStorage.getItem(OLD_KEY);
    const ids: string[] = old ? JSON.parse(old) : [];
    const validIds = ids.filter(id => !!findDestination(id));

    if (validIds.length === 0) {
      alert('Please add destinations in Trip Planner first.');
      return;
    }

    const trip = createTrip(validIds);
    persist([trip, ...trips]);
  }

  function deleteTrip(id: string) {
    if (confirm('Are you sure you want to delete this trip?')) {
      persist(trips.filter(t => t.id !== id));
    }
  }

  const visibleTrips = useMemo(() => {
    if (activeTab === 'All Trips') return trips;
    if (activeTab === 'Completed') {
      return trips.filter(t => t.tasks.length > 0 && t.tasks.every(x => x.done));
    }
    return trips.filter(t => !t.tasks.every(x => x.done));
  }, [trips, activeTab]);

  const totalCost = (e: Expenses) =>
    e.hotel + e.transport + e.food + e.activities + e.other;

  const money = (n: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(n);

  if (!ready) {
    return <main className="mx-auto max-w-7xl p-10">Loading your trips...</main>;
  }

  return (
    <main className="min-h-screen bg-[#faf7f2] px-5 py-12 text-[#263b32] sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#71816b]">
              — Your journeys
            </p>
            <h1 className="mt-3 font-serif text-5xl tracking-tight sm:text-6xl">
              My Saved <span className="italic text-[#89947c]">Trips</span>
            </h1>
            <p className="mt-4 text-sm text-[#77766e] sm:text-base">
              Your travel plans, expenses and remaining tasks in one place.
            </p>
          </div>

          <Link
            href="/trip-planner"
            className="inline-flex items-center gap-2 rounded-full bg-[#315d4d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#24483b]"
          >
            <Plus size={17} /> Plan a new trip
          </Link>
        </div>

        {/* Summary */}
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#e9e3d9] bg-white p-5">
            <p className="text-sm text-[#77766e]">Saved trips</p>
            <p className="mt-2 text-3xl font-bold">{trips.length}</p>
          </div>
          <div className="rounded-2xl border border-[#e9e3d9] bg-white p-5">
            <p className="text-sm text-[#77766e]">Total planned expenses</p>
            <p className="mt-2 text-3xl font-bold">
              {money(trips.reduce((sum, t) => sum + totalCost(t.expenses), 0))}
            </p>
          </div>
          <div className="rounded-2xl border border-[#e9e3d9] bg-white p-5">
            <p className="text-sm text-[#77766e]">Completed tasks</p>
            <p className="mt-2 text-3xl font-bold">
              {trips.reduce((sum, t) => sum + t.tasks.filter(x => x.done).length, 0)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-9 flex flex-wrap gap-3">
          {['All Trips', 'Upcoming', 'Completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-6 py-3 text-sm font-semibold ${
                activeTab === tab
                  ? 'border-[#315d4d] bg-[#315d4d] text-white'
                  : 'border-[#e2dbd0] bg-transparent text-[#59665b] hover:bg-white'
              }`}
            >
              {tab} {tab === 'All Trips' ? `(${trips.length})` : ''}
            </button>
          ))}
        </div>

        {/* Trip cards */}
        <div className="mt-6 space-y-7">
          {visibleTrips.map(trip => {
            const places = trip.destinations
              .map(findDestination)
              .filter(Boolean);
            const spent = totalCost(trip.expenses);
            const remaining = trip.budget - spent;
            const done = trip.tasks.filter(t => t.done).length;
            const progress = trip.tasks.length
              ? Math.round(done / trip.tasks.length * 100)
              : 0;
            const completed = progress === 100;

            return (
              <article
                key={trip.id}
                className="overflow-hidden rounded-3xl border border-[#e8e1d7] bg-white shadow-sm"
              >
                <div className="grid lg:grid-cols-[0.85fr_1.15fr]">

                  {/* Destination panel */}
                  <div className="relative flex min-h-[250px] flex-col justify-between bg-gradient-to-br from-[#244b43] via-[#52796c] to-[#b6a88a] p-7 text-white">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold backdrop-blur">
                        {completed ? '✓ Completed' : '✦ Saved itinerary'}
                      </span>
                      <Plane size={25} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-white/75">
                        Your destinations
                      </p>
                      <h2 className="mt-2 font-serif text-3xl">
                        {places.map(p => p!.name).join(' → ') || trip.name}
                      </h2>
                      <p className="mt-3 text-sm text-white/80">
                        {places.length} destinations · India
                      </p>
                    </div>
                  </div>

                  {/* Main trip information */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-serif text-3xl text-[#263b32]">
                          {trip.name}
                        </h2>
                        <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#77766e]">
                          <MapPin size={15} />
                          {places.map(p => p!.name).join(' → ') || 'No destinations'}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteTrip(trip.id)}
                        title="Delete trip"
                        className="rounded-lg p-2 text-[#9b7770] hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Dates */}
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <label className="text-xs font-semibold text-[#77766e]">
                        <span className="mb-2 flex items-center gap-2">
                          <CalendarDays size={15} /> Start date
                        </span>
                        <input
                          type="date"
                          value={trip.startDate}
                          onChange={e => updateTrip(trip.id, { startDate: e.target.value })}
                          className="w-full rounded-xl border border-[#e8e1d7] bg-[#faf8f4] p-3 text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold text-[#77766e]">
                        <span className="mb-2 flex items-center gap-2">
                          <CalendarDays size={15} /> End date
                        </span>
                        <input
                          type="date"
                          min={trip.startDate || undefined}
                          value={trip.endDate}
                          onChange={e => updateTrip(trip.id, { endDate: e.target.value })}
                          className="w-full rounded-xl border border-[#e8e1d7] bg-[#faf8f4] p-3 text-sm"
                        />
                      </label>
                    </div>

                    {/* Budget */}
                    <div className="mt-6 rounded-2xl bg-[#f3f5ef] p-5">
                      <div className="flex items-center gap-2 font-bold">
                        <Wallet size={19} /> Trip Budget
                      </div>
                      <label className="mt-3 block text-xs font-semibold text-[#77766e]">
                        Total budget (₹)
                        <input
                          type="number"
                          min="0"
                          value={trip.budget}
                          onChange={e => updateTrip(trip.id, {
                            budget: Math.max(0, Number(e.target.value))
                          })}
                          className="mt-2 w-full rounded-xl border border-[#dce3d7] bg-white p-3 text-lg font-bold"
                          placeholder="Enter your total budget"
                        />
                      </label>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-[#77766e]">Estimated expenses</p>
                          <p className="mt-1 text-xl font-bold">{money(spent)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-[#77766e]">Remaining budget</p>
                          <p className={`mt-1 text-xl font-bold ${remaining < 0 ? 'text-red-600' : 'text-[#315d4d]'}`}>
                            {money(remaining)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#dce4d9]">
                        <div
                          className="h-full rounded-full bg-[#56866b]"
                          style={{
                            width: `${trip.budget > 0 ? Math.min(100, spent / trip.budget * 100) : 0}%`
                          }}
                        />
                      </div>
                    </div>

                    {/* Expense breakdown */}
                    <div className="mt-6">
                      <h3 className="font-bold">Expense Breakdown</h3>
                      <p className="mt-1 text-xs text-[#88847a]">
                        Enter estimated costs. These are planning estimates, not confirmed bookings.
                      </p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {([
                          ['hotel', 'Hotels', Hotel],
                          ['transport', 'Transport', Bus],
                          ['food', 'Food', Utensils],
                          ['activities', 'Activities', Ticket],
                          ['other', 'Other expenses', PiggyBank],
                        ] as const).map(([key, label, Icon]) => (
                          <label key={key} className="flex items-center gap-3 rounded-xl border border-[#eee9e1] p-3">
                            <span className="rounded-lg bg-[#f3f5ef] p-2 text-[#52796c]">
                              <Icon size={17} />
                            </span>
                            <span className="min-w-0 flex-1 text-sm font-medium">{label}</span>
                            <input
                              type="number"
                              min="0"
                              value={trip.expenses[key]}
                              onChange={e => updateExpense(trip.id, key, Number(e.target.value))}
                              className="w-24 rounded-lg border border-[#e8e1d7] p-2 text-right text-sm"
                            />
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Remaining tasks */}
                    <div className="mt-7 rounded-2xl border border-[#e8e1d7] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="flex items-center gap-2 font-bold">
                          <CheckCircle2 size={19} className="text-[#52796c]" />
                          Remaining Items
                        </h3>
                        <span className="text-xs font-bold text-[#52796c]">
                          {done}/{trip.tasks.length} completed
                        </span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {trip.tasks.map(task => (
                          <button
                            key={task.id}
                            onClick={() => toggleTask(trip, task.id)}
                            className="flex w-full items-center gap-3 text-left text-sm"
                          >
                            {task.done
                              ? <CheckCircle2 size={18} className="text-green-700" />
                              : <Circle size={18} className="text-[#a6aa9b]" />
                            }
                            <span className={task.done ? 'text-[#999] line-through' : 'text-[#4f5d53]'}>
                              {task.title}
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e9eee7]">
                        <div
                          className="h-full rounded-full bg-[#56866b]"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <p className="mt-2 text-right text-xs text-[#77766e]">
                        {progress}% planning completed
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#88847a]">
                        <Save size={14} className="mr-1 inline" />
                        Changes saved in this browser
                      </span>
                      <Link
                        href="/trip-planner"
                        className="inline-flex items-center gap-2 rounded-full bg-[#315d4d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#24483b]"
                      >
                        Edit itinerary <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {visibleTrips.length === 0 && (
            <div className="rounded-3xl border-2 border-dashed border-[#ddd6ca] bg-white/60 px-6 py-16 text-center">
              <Plane size={38} className="mx-auto text-[#81917c]" />
              <h2 className="mt-5 font-serif text-3xl">Your journey starts here</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#77766e]">
                Save an itinerary from your Trip Planner to manage your budget,
                travel dates and remaining tasks here.
              </p>
              <Link
                href="/trip-planner"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#315d4d] px-6 py-3 text-sm font-semibold text-white"
              >
                Open Trip Planner <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>

        <p className="mt-10 text-center text-xs text-[#999187]">
          Roam Route · PS030 · Travel planning and estimated expenses only.
          No live hotel inventory, payments or confirmed reservations.
        </p>
      </div>
    </main>
  );
}
