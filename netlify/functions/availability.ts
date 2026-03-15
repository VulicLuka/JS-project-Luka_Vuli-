import { google } from 'googleapis';

export const handler = async (event: any) => {
  console.log('🔥 AVAILABILITY FUNCTION HIT');

  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const { date } = JSON.parse(event.body); // YYYY-MM-DD
    if (!date) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing date' })
      };
    }

    const auth = new google.auth.JWT({
      email: process.env.GOOGLE_CLIENT_EMAIL,
      key: (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/calendar.readonly']
    });

    const calendar = google.calendar({ version: 'v3', auth });

    const start = new Date(`${date}T00:00:00`);
const end = new Date(`${date}T23:59:59`);

const timeMin = start.toISOString();
const timeMax = end.toISOString();


    const res = await calendar.events.list({
      calendarId: process.env.GOOGLE_CALENDAR_ID!,
      timeMin,
      timeMax,
      singleEvents: true,
      orderBy: 'startTime'
    });

    const busy = (res.data.items || [])
      .filter(e => e.start?.dateTime && e.end?.dateTime)
      .map(e => ({
        start: e.start!.dateTime!,
        end: e.end!.dateTime!
      }));

    console.log('🟥 BUSY BLOCKS:', busy);

    return {
      statusCode: 200,
      body: JSON.stringify({ busy })
    };
  } catch (err) {
    console.error('❌ AVAILABILITY ERROR', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch availability' })
    };
  }
};
