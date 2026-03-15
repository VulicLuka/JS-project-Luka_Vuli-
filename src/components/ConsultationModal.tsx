import { X, ChevronLeft, ChevronRight, ChevronDown, Check } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/* ===== WORKING HOURS ===== */
const WORKING_HOURS: Record<number, { start: number; end: number } | null> = {
  0: null,
  1: { start: 13, end: 20 },
  2: { start: 7, end: 14 },
  3: { start: 13, end: 20 },
  4: { start: 7, end: 14 },
  5: { start: 13, end: 20 },
  6: { start: 7, end: 13 },
};

const DAYS_HR = ['N', 'P', 'U', 'S', 'Č', 'P', 'S'];
const MONTHS_HR = [
  'Siječanj',
  'Veljača',
  'Ožujak',
  'Travanj',
  'Svibanj',
  'Lipanj',
  'Srpanj',
  'Kolovoz',
  'Rujan',
  'Listopad',
  'Studeni',
  'Prosinac',
];

/* ===== SERVICES (CATEGORY -> TYPES) ===== */
const SERVICE_OPTIONS = {
  Masaža: [
    'Masaža leđa',
    'Opuštajuća masaža',
    'Sportska masaža',
    'Anticelulitna masaža',
    'Masaža za trudnice',
    'Masaža lica, vrata i dekoltea',
    'Masaža ruku i šaka',
    'Masaža na prijenosnoj stolici',
  ],
  'Lice i tijelo': ['Tretmani lica', 'Tretmani tijela'],
  'Limfna drenaža': ['Limfna drenaža'],
} as const;

type ServiceCategory = keyof typeof SERVICE_OPTIONS;
type ServiceType = (typeof SERVICE_OPTIONS)[ServiceCategory][number];
type Preselect = { category: ServiceCategory; type: ServiceType };

/**
 * Route -> preselect mapping.
 * Uses "includes" matching so nested paths still match.
 */


const SERVICE_ROUTE_MAP: Array<{ match: string; value: Preselect }> = [
  { match: '/masaza', value: { category: 'Masaža', type: 'Masaža leđa' } },
  { match: '/lice-i-tijelo', value: { category: 'Lice i tijelo', type: 'Tretmani lica' } },
  { match: '/limfna-drenaza', value: { category: 'Limfna drenaža', type: 'Limfna drenaža' } },

  { match: '/masaza-leda', value: { category: 'Masaža', type: 'Masaža leđa' } },
  { match: '/opustajuca', value: { category: 'Masaža', type: 'Opuštajuća masaža' } },
  { match: '/sportska', value: { category: 'Masaža', type: 'Sportska masaža' } },
  { match: '/anticelulitna', value: { category: 'Masaža', type: 'Anticelulitna masaža' } },
  { match: '/trudnice', value: { category: 'Masaža', type: 'Masaža za trudnice' } },
  { match: '/lica-vrata', value: { category: 'Masaža', type: 'Masaža lica, vrata i dekoltea' } },
  { match: '/ruku-saka', value: { category: 'Masaža', type: 'Masaža ruku i šaka' } },
  { match: '/prijenosna-stolica', value: { category: 'Masaža', type: 'Masaža na prijenosnoj stolici' } },

  { match: '/tretmani-lica', value: { category: 'Lice i tijelo', type: 'Tretmani lica' } },
  { match: '/tretmani-tijela', value: { category: 'Lice i tijelo', type: 'Tretmani tijela' } },

  { match: '/limfna-drenaza-opustanje', value: { category: 'Limfna drenaža', type: 'Limfna drenaža' } },
  { match: '/limfna-drenaza-sportska', value: { category: 'Limfna drenaža', type: 'Limfna drenaža' } },
  { match: '/estetska-limfna-drenaza', value: { category: 'Limfna drenaža', type: 'Limfna drenaža' } },
];

function getPreselectForPath(pathname: string): Preselect | null {
  const hits = SERVICE_ROUTE_MAP
    .filter((r) => pathname.includes(r.match))
    .sort((a, b) => b.match.length - a.match.length);

  return hits[0]?.value ?? null;
}

/* ===== LOCAL DATE FORMAT ===== */
function formatLocalDate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/* ===== CUSTOM DROPDOWN ===== */
type DropdownOption<T extends string> = {
  value: T;
  label: string;
};

interface CustomDropdownProps<T extends string> {
  label: string;
  value: T | '';
  onChange: (value: T) => void;
  options: readonly DropdownOption<T>[];
  placeholder: string;
  disabled?: boolean;
  hint?: string;
}

function CustomDropdown<T extends string>({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  hint,
}: CustomDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  return (
    <div ref={rootRef} className="space-y-1.5">
      <label className="text-sm font-semibold text-slate-700">{label}</label>

      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => !disabled && setOpen((p) => !p)}
          onKeyDown={(e) => {
            if (disabled) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setOpen((p) => !p);
            } else if (e.key === 'Escape') {
              setOpen(false);
            } else if (e.key === 'ArrowDown' && !open) {
              e.preventDefault();
              setOpen(true);
            }
          }}
          className={`group w-full rounded-2xl border px-4 py-3.5 text-left shadow-sm transition-all duration-200 ${
            disabled
              ? 'cursor-not-allowed border-slate-200 bg-slate-100/80 text-slate-400'
              : open
              ? 'border-blue-500 bg-blue-50/70 ring-4 ring-blue-100'
              : selected
              ? 'border-blue-300 bg-blue-50/40 text-slate-800 hover:border-blue-400'
              : 'border-slate-200/80 bg-white/95 text-slate-800 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <span
              className={`block truncate text-sm font-medium ${
                selected ? 'text-slate-800' : 'text-slate-400'
              }`}
            >
              {selected ? selected.label : placeholder}
            </span>

            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all ${
                disabled
                  ? 'bg-slate-200 text-slate-400'
                  : open
                  ? 'bg-blue-100 text-blue-700'
                  : selected
                  ? 'bg-blue-100/80 text-blue-700'
                  : 'bg-slate-100/80 text-slate-500'
              }`}
            >
              <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </span>
          </div>
        </button>

        {open && !disabled && (
          <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
            <div role="listbox" className="max-h-64 overflow-y-auto p-1.5">
              {options.map((option) => {
                const isSelected = option.value === value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(option.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors active:bg-blue-100 ${
                      isSelected
                        ? 'bg-blue-100 font-semibold text-blue-800'
                        : 'text-slate-700 hover:bg-blue-50'
                    }`}
                  >
                    <span className="truncate pr-2">{option.label}</span>
                    <span className="w-5 shrink-0">
                      {isSelected ? <Check size={16} className="text-blue-600" /> : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const location = useLocation();

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState<30 | 60 | null>(null);

  const [googleBusy, setGoogleBusy] = useState<{ start: Date; end: Date }[]>([]);
  const [loadingDate, setLoadingDate] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [serviceCategory, setServiceCategory] = useState<ServiceCategory | ''>('');
  const [serviceType, setServiceType] = useState<ServiceType | ''>('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    note: '',
  });

  useEffect(() => {
    if (!isOpen) return;

    setCurrentMonth(new Date());
    setSelectedDate(null);
    setSelectedTime(null);
    setDuration(null);
    setGoogleBusy([]);
    setLoadingDate(null);
    setIsSuccess(false);
    setIsSubmitting(false);

    const pre = getPreselectForPath(location.pathname);

    if (pre) {
      setServiceCategory(pre.category);
      setServiceType(pre.type);
    } else {
      setServiceCategory('');
      setServiceType('');
    }

    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      note: '',
    });
  }, [isOpen, location.pathname]);

  useEffect(() => {
    if (!loadingDate) return;

    fetch('/.netlify/functions/availability', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: loadingDate }),
    })
      .then((res) => res.json())
      .then((data) => {
        setGoogleBusy(
          (data.busy || []).map((b: any) => ({
            start: new Date(b.start),
            end: new Date(b.end),
          }))
        );
        setLoadingDate(null);
      })
      .catch(() => {
        setGoogleBusy([]);
        setLoadingDate(null);
      });
  }, [loadingDate]);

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

  function getTimeSlotsForDate(date: Date, slotDuration: 30 | 60) {
    const config = WORKING_HOURS[date.getDay()];
    if (!config) return [];

    const slots: string[] = [];
    const startMinutes = config.start * 60;
    const endMinutes = config.end * 60;

    for (let t = startMinutes; t + slotDuration <= endMinutes; t += 30) {
      const h = Math.floor(t / 60);
      const m = t % 60;
      slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }

    return slots;
  }

  function isBlocked(date: Date, time: string) {
    if (!duration) return true;

    const [h, m] = time.split(':').map(Number);
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m);
    const end = new Date(start.getTime() + duration * 60000);

    return googleBusy.some((block) => start < block.end && end > block.start);
  }

  const isLoading = loadingDate !== null;

  const canSubmit =
    !!serviceCategory &&
    !!serviceType &&
    !!selectedDate &&
    !!selectedTime &&
    !!duration &&
    !!formData.firstName &&
    !!formData.lastName &&
    !!formData.email &&
    !!formData.phone;

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200';

  const categoryOptions: readonly DropdownOption<ServiceCategory>[] = (
    Object.keys(SERVICE_OPTIONS) as ServiceCategory[]
  ).map((cat) => ({
    value: cat,
    label: cat,
  }));

  const typeOptions: readonly DropdownOption<ServiceType>[] = serviceCategory
    ? SERVICE_OPTIONS[serviceCategory].map((t) => ({
        value: t,
        label: t,
      }))
    : [];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!canSubmit) return;
    if (!serviceCategory || !serviceType) return;
    if (!selectedDate || !selectedTime || !duration) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('/.netlify/functions/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ime: formData.firstName,
          prezime: formData.lastName,
          email: formData.email,
          telefon: formData.phone,
          notes: formData.note || '',
          datum: formatLocalDate(selectedDate),
          vrijeme: selectedTime,
          duration,
          service: `${serviceCategory} — ${serviceType}`,
        }),
      });

      setIsSubmitting(false);
      if (res.ok) setIsSuccess(true);
    } catch {
      setIsSubmitting(false);
    }
  }

  if (!isOpen) return null;
  const days = getDaysInMonth(currentMonth);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative w-full max-w-3xl rounded-3xl border border-white/60 bg-white/95 p-6 shadow-2xl backdrop-blur-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={22} />
        </button>

        <h3 className="mb-4 text-2xl font-bold text-blue-900">Rezervacija</h3>

        {isSuccess ? (
          <div className="py-10 text-center font-semibold text-green-600">
            Uspješno poslano. Javljamo se uskoro.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-3 md:col-span-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-800">Odabir usluge</p>
                  {(serviceCategory || serviceType) && (
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                      {serviceCategory ? serviceCategory : 'Bez kategorije'}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <CustomDropdown<ServiceCategory>
                    label="Vrsta usluge"
                    value={serviceCategory}
                    options={categoryOptions}
                    placeholder="Odaberite vrstu..."
                    onChange={(cat) => {
                      setServiceCategory(cat);
                      setServiceType(SERVICE_OPTIONS[cat][0]);
                    }}
                    hint={
                      !serviceCategory
                        ? 'Prvo odaberite glavnu kategoriju.'
                        : `Odabrano: ${serviceCategory}`
                    }
                  />

                  <CustomDropdown<ServiceType>
                    label="Tip usluge"
                    value={serviceType}
                    options={typeOptions}
                    placeholder="Odaberite tip..."
                    disabled={!serviceCategory}
                    onChange={(type) => setServiceType(type)}
                    hint={serviceCategory && serviceType ? `Odabrano: ${serviceType}` : undefined}
                  />
                </div>
              </div>

              {(!serviceCategory || !serviceType) && (
                <p className="-mt-1 text-xs text-slate-500">
                  Odaberite vrstu i tip usluge prije slanja upita.
                </p>
              )}

              <input
                required
                placeholder="Ime"
                className={inputClass}
                value={formData.firstName}
                onChange={(e) => setFormData((p) => ({ ...p, firstName: e.target.value }))}
              />
              <input
                required
                placeholder="Prezime"
                className={inputClass}
                value={formData.lastName}
                onChange={(e) => setFormData((p) => ({ ...p, lastName: e.target.value }))}
              />
              <input
                required
                type="email"
                placeholder="Email"
                className={inputClass}
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
              />
              <input
                required
                placeholder="Telefon"
                className={inputClass}
                value={formData.phone}
                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
              />
              <textarea
                placeholder="Napomena (opcionalno)"
                rows={3}
                className={`${inputClass} resize-none`}
                value={formData.note}
                onChange={(e) => setFormData((p) => ({ ...p, note: e.target.value }))}
              />

              <button
                disabled={isSubmitting || !canSubmit}
                className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-sm transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-blue-600"
              >
                {isSubmitting ? 'Šaljem…' : 'Pošalji upit'}
              </button>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3 text-sm">
              <div className="mb-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition-all hover:bg-white hover:shadow-sm"
                >
                  <ChevronLeft size={16} />
                </button>

                <span className="font-semibold text-slate-800">
                  {MONTHS_HR[currentMonth.getMonth()].slice(0, 3)} {currentMonth.getFullYear()}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
                  }
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition-all hover:bg-white hover:shadow-sm"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] text-slate-500">
                {DAYS_HR.map((d, idx) => (
                  <div key={`${d}-${idx}`} className="py-1">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {days.map((date, i) =>
                  date ? (
                    <button
                      key={i}
                      type="button"
                      disabled={!isDateSelectable(date)}
                      onClick={() => {
                        const d = new Date(date);
                        d.setHours(0, 0, 0, 0);
                        setSelectedDate(d);
                        setSelectedTime(null);
                        setDuration(null);
                        setLoadingDate(formatLocalDate(d));
                      }}
                      className={`aspect-square rounded-xl text-xs font-medium transition-all ${
                        selectedDate?.toDateString() === date.toDateString()
                          ? 'bg-blue-600 text-white shadow-sm'
                          : isDateSelectable(date)
                          ? 'text-slate-700 hover:bg-white hover:shadow-sm'
                          : 'cursor-not-allowed text-slate-300'
                      }`}
                    >
                      {date.getDate()}
                    </button>
                  ) : (
                    <div key={i} />
                  )
                )}
              </div>

              {selectedDate && (
                <div className="mt-3 flex gap-2">
                  {[30, 60].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setDuration(d as 30 | 60);
                        setSelectedTime(null);
                      }}
                      className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
                        duration === d
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {d} min
                    </button>
                  ))}
                </div>
              )}

              {selectedDate && duration && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {getTimeSlotsForDate(selectedDate, duration).map((time) => {
                    const blocked = isLoading || isBlocked(selectedDate, time);

                    return (
                      <button
                        key={time}
                        type="button"
                        disabled={blocked}
                        onClick={() => !blocked && setSelectedTime(time)}
                        className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                          selectedTime === time
                            ? 'bg-amber-500 text-white shadow-sm'
                            : blocked
                            ? 'cursor-not-allowed bg-slate-200 text-slate-400 line-through'
                            : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}