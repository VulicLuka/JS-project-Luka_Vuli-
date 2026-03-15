import { google } from 'googleapis';

export const handler = async (event: any) => {
  console.log('📩 CONTACT FUNCTION HIT', event.body);

  try {
    if (event.httpMethod !== 'POST') {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: 'Method Not Allowed' }),
      };
    }

    const body = JSON.parse(event.body || '{}');

    const {
      imePrezime = '',
      email = '',
      telefon = '',
      poruka = '',
      sourcePage = '/kontakt',
    } = body;

    const fullName = String(imePrezime).trim();
    const emailSafe = String(email).trim();
    const phoneSafe = String(telefon).trim();
    const messageSafe = String(poruka).trim();

    // Basic validation
    if (!fullName || !emailSafe || !messageSafe) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Nedostaju obavezna polja.' }),
      };
    }

    // Split "Ime i prezime" into Ime + Prezime for your sheet columns
    const parts = fullName.split(/\s+/).filter(Boolean);
    const ime = parts[0] || '';
    const prezime = parts.length > 1 ? parts.slice(1).join(' ') : '';

    /* ================= ENV / CONFIG ================= */
    const GOOGLE_CLIENT_EMAIL = (process.env.GOOGLE_CLIENT_EMAIL || '').trim();
    const GOOGLE_PRIVATE_KEY = (process.env.GOOGLE_PRIVATE_KEY || '')
      .replace(/\\n/g, '\n')
      .trim();

    // sanitize spreadsheet id in case it was pasted with trailing slash/spaces
    const CONTACT_SHEET_ID = (process.env.GOOGLE_SHEET_ID_CONTACTS || '')
      .trim()
      .replace(/\/+$/, '');

    const CONTACT_SHEET_TAB = (process.env.GOOGLE_SHEET_CONTACTS_TAB || 'List1').trim();

    if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !CONTACT_SHEET_ID) {
      console.error('❌ Missing required env vars', {
        hasGoogleClientEmail: !!GOOGLE_CLIENT_EMAIL,
        hasGooglePrivateKey: !!GOOGLE_PRIVATE_KEY,
        hasContactSheetId: !!CONTACT_SHEET_ID,
      });

      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Server configuration error' }),
      };
    }

    // Debug without exposing full secret/id
    console.log('📄 Contact sheet config', {
      sheetIdLength: CONTACT_SHEET_ID.length,
      tab: CONTACT_SHEET_TAB,
      sourcePage,
    });

    /* ================= AUTH ================= */
    const auth = new google.auth.JWT({
      email: GOOGLE_CLIENT_EMAIL,
      key: GOOGLE_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    /* ================= APPEND TO SHEET =================
       Spreadsheet columns (A:H):
       A Ime
       B Prezime
       C Email
       D Telefon
       E Poruka
       F Izvor stranice
       G Status
       H Vrijeme zaprimanja
    */
    await sheets.spreadsheets.values.append({
      spreadsheetId: CONTACT_SHEET_ID,
      range: `${CONTACT_SHEET_TAB}!A:G`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          ime,
          prezime,
          emailSafe,
          phoneSafe,
          messageSafe,
          'new',
          new Date().toLocaleString('hr-HR', { timeZone: 'Europe/Zagreb' }),
        ]],
      },
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (err: any) {
    console.error('❌ CONTACT FUNCTION ERROR', err);

    // More helpful logging for Google API errors
    if (err?.response?.data) {
      console.error('❌ Google API response data:', err.response.data);
    }

    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Contact submit failed' }),
    };
  }
};