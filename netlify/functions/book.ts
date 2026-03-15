import { google } from 'googleapis';

/* ================= HELPERS ================= */
function addMinutes(time: string, minutes: number) {
  const [h, m] = time.split(':').map(Number);
  const d = new Date(2000, 0, 1, h, m + minutes);
  return `${String(d.getHours()).padStart(2, '0')}:${String(
    d.getMinutes()
  ).padStart(2, '0')}`;
}

/* ================= HANDLER ================= */
export const handler = async (event: any) => {
  console.log('📘 BOOK FUNCTION HIT', event.body);

  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const body = JSON.parse(event.body);

    const {
      ime,
      prezime,
      email,
      telefon,
      notes,
      datum,     // YYYY-MM-DD (LOCAL)
      vrijeme, 
      trajanje,  // HH:mm (LOCAL)
      service,
      duration = 30 // minutes (30 or 60)
    } = body;

    /* ================= AUTH ================= */
    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_CLIENT_EMAIL!,
      key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      scopes: [
        'https://www.googleapis.com/auth/calendar',
        'https://www.googleapis.com/auth/spreadsheets'
      ]
    });

    /* ================= GOOGLE CALENDAR ================= */
    const calendar = google.calendar({ version: 'v3', auth });

    await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID!,
      requestBody: {
        summary: `${service} – ${ime} ${prezime}`,
        description: notes || '',
        start: {
          dateTime: `${datum}T${vrijeme}:00`,
          timeZone: 'Europe/Zagreb'
        },
        end: {
          dateTime: `${datum}T${addMinutes(vrijeme, duration)}:00`,
          timeZone: 'Europe/Zagreb'
        }
      }
    });

    /* ================= GOOGLE SHEETS ================= */
    const sheets = google.sheets({ version: 'v4', auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID!,
      range: 'List1!A:K',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          ime,
          prezime,
          email,
          telefon,
          notes || '',
          datum,
          vrijeme,
          trajanje,
          service,
          'confirmed',
          new Date().toLocaleString('hr-HR', {
            timeZone: 'Europe/Zagreb'
          })
        ]]
      }
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };
  } catch (err) {
    console.error('❌ BOOK FUNCTION ERROR', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Booking failed' })
    };
  }
};
