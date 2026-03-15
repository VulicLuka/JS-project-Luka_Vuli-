import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, Check } from 'lucide-react';

interface BookingCalendarProps {
  serviceType: string;
  serviceName: string;
}

/* ================= WORKING HOURS ================= */
const WORKING_HOURS: Record<number, { start: number; end: number } | null> = {
  0: null,
  1: { start: 13, end: 20 },
  2: { start: 7, end: 14 },
  3: { start: 13, end: 20 },
  4: { start: 7, end: 14 },
  5: { start: 13, end: 20 },
  6: { start: 7, end: 13 }
};

const DAYS_HR = ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub'];
const MONTHS_HR = [
  'Siječanj', 'Veljača', 'Ožujak', 'Travanj', 'Svibanj', 'Lipanj',
  'Srpanj', 'Kolovoz', 'Rujan', 'Listopad', 'Studeni', 'Prosinac'
];

export default function BookingCalendar({
  serviceType,
  serviceName
}: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState<30 | 60 | null>(null);

  const [googleBusy, setGoogleBusy] = useState<{ start: Date; end: Date }[]>([]);
  const [loadingDate, setLoadingDate] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });

  /* ================= GOOGLE AVAILABILITY ================= */
  useEffect(() => {
    if (!loadingDate) return;

    fetch('/.netlify/functions/availability', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: loadingDate })
    })
      .then(res => res.json())
      .then(data => {
        setGoogleBusy(
          (data.busy || []).map((b: any) => ({
            start: new Date(b.start),
            end: new Date(b.end)
          }))
        );
        setLoadingDate(null);
      })
      .catch(() => {
        setGoogleBusy([]);
        setLoadingDate(null);
      });
  }, [loadingDate]);

  /* ================= HELPERS ================= */
  function getDaysInMonth(date: Date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const days: (Date | null)[] = [];
    for (let i = 0; i < firstDay.getDay(); i++) days.push(null);
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  }

  function isDateSelectable(date: Date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today && WORKING_HOURS[date.getDay()] !== null;
  }

  /* 🔑 CORRECT SLOT GENERATION */
  function getTimeSlotsForDate(date: Date, duration: 30 | 60) {
    const config = WORKING_HOURS[date.getDay()];
    if (!config) return [];

    const slots: string[] = [];

    const startMinutes = config.start * 60;
    const endMinutes = config.end * 60;

    for (let t = startMinutes; t + duration <= endMinutes; t += 30) {
      const h = Math.floor(t / 60);
      const m = t % 60;
      slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }

    return slots;
  }

  function isBlockedByGoogle(date: Date, time: string) {
    if (!duration) return true;

    const [h, m] = time.split(':').map(Number);
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m);
    const end = new Date(start.getTime() + duration * 60000);

    return googleBusy.some(
      block => start < block.end && end > block.start
    );
  }

  const days = getDaysInMonth(currentMonth);
  const isLoading = loadingDate !== null;

  /* ================= SUBMIT ================= */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !duration) return;

    setIsSubmitting(true);

    const datum = `${selectedDate.getFullYear()}-${String(
      selectedDate.getMonth() + 1
    ).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;

    const res = await fetch('/.netlify/functions/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ime: formData.name.split(' ')[0] || '',
        prezime: formData.name.split(' ').slice(1).join(' ') || '',
        email: formData.email,
        telefon: formData.phone,
        notes: formData.notes,
        datum,
        vrijeme: selectedTime,
        duration,
        service: serviceName
      })
    });

    setIsSubmitting(false);
    if (res.ok) setIsSuccess(true);
  }

  /* ================= SUCCESS ================= */
  if (isSuccess) {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
        <Check size={48} className="mx-auto text-green-600 mb-4" />
        <h3 className="text-2xl font-bold mb-2">Zahtjev poslan</h3>
        <p className="text-slate-600">Termin je rezerviran.</p>
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-950 p-6 md:p-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Rezervirajte termin</h3>
        <p className="text-blue-200">{serviceName} - odaberite datum i vrijeme</p>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() =>
              setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
            }
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft />
          </button>

          <h4 className="font-bold">
            {MONTHS_HR[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h4>

          <button
            onClick={() =>
              setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
            }
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
            aria-label="Next month"
          >
            <ChevronRight />
          </button>
        </div>

        {/* Calendar */}
        <div className="grid grid-cols-7 gap-1 mb-6">
          {DAYS_HR.map(d => (
            <div key={d} className="text-center text-sm font-semibold text-slate-500">
              {d}
            </div>
          ))}

          {days.map((date, i) =>
            date ? (
              <button
                key={i}
                disabled={!isDateSelectable(date)}
                onClick={() => {
                  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
                  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                  setSelectedDate(d);
                  setSelectedTime(null);
                  setDuration(null);
                  setLoadingDate(key);
                }}
                className={`aspect-square rounded-xl ${
                  selectedDate?.toDateString() === date.toDateString()
                    ? 'bg-blue-900 text-white'
                    : isDateSelectable(date)
                    ? 'hover:bg-blue-100'
                    : 'text-slate-300'
                }`}
              >
                {date.getDate()}
              </button>
            ) : (
              <div key={i} className="aspect-square" />
            )
          )}
        </div>

        {/* Duration */}
        {selectedDate && (
          <div className="flex gap-3 mb-6">
            {[30, 60].map(d => (
              <button
                key={d}
                onClick={() => {
                  setDuration(d as 30 | 60);
                  setSelectedTime(null);
                }}
                className={`flex-1 py-3 rounded-xl font-semibold ${
                  duration === d
                    ? 'bg-blue-900 text-white'
                    : 'bg-slate-100 hover:bg-blue-100'
                }`}
              >
                {d} min
              </button>
            ))}
          </div>
        )}

        {/* Time slots */}
        {selectedDate && duration && (
          <>
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <Clock size={18} /> Dostupni termini
            </h4>

            <div className="grid grid-cols-5 gap-2 mb-6">
              {getTimeSlotsForDate(selectedDate, duration).map(time => {
                const blocked = isLoading || isBlockedByGoogle(selectedDate, time);

                return (
                  <button
                    key={time}
                    disabled={blocked}
                    onClick={() => !blocked && setSelectedTime(time)}
                    className={`py-3 rounded-xl font-semibold text-sm ${
                      selectedTime === time
                        ? 'bg-amber-500 text-white'
                        : blocked
                        ? 'bg-slate-200 text-slate-400 line-through'
                        : 'bg-slate-100 hover:bg-blue-100'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Form */}
        {selectedTime && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              required
              placeholder="Ime i prezime"
              className="w-full p-4 rounded-xl border"
              value={formData.name}
              onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="w-full p-4 rounded-xl border"
              value={formData.email}
              onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
            />
            <input
              required
              placeholder="Telefon"
              className="w-full p-4 rounded-xl border"
              value={formData.phone}
              onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
            />
            <textarea
              placeholder="Dodatne informacije"
              className="w-full p-4 rounded-xl border"
              value={formData.notes}
              onChange={e => setFormData(p => ({ ...p, notes: e.target.value }))}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-amber-500 text-white py-4 rounded-xl font-bold"
            >
              {isSubmitting ? 'Spremanje...' : 'Pošalji zahtjev'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
