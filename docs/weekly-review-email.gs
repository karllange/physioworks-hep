/**
 * PhysioWorks HEP: weekly review list email (Google Apps Script).
 *
 * Runs in the clinic's own Google account (clinic.director@physioworks.clinic). Every Monday
 * morning it reads the open "Flag for review" notes from Supabase and emails a summary with a
 * link to the table. Nothing here is patient data: the notes are about exercises, and the app
 * strips identifiers before saving them.
 *
 * Setup (once, about 5 minutes):
 *   1. Signed in as clinic.director@physioworks.clinic, go to script.google.com and click New project.
 *   2. Delete the starter code, paste this whole file, and click Save. Name it "PhysioWorks review email".
 *   3. In the function menu at the top choose weeklyReviewEmail and click Run. Allow the permissions
 *      it asks for (send email as you, connect to an external service). Check your inbox.
 *   4. Choose createMondayTrigger and click Run once. It schedules the email for every Monday,
 *      9 to 10 AM Pacific. Run it again any time; it replaces the old schedule.
 *
 * The Supabase key below is the public (publishable) key. It can only call the review list
 * functions, so it is safe to keep in this script.
 */

const SUPABASE_URL = 'https://tqxlzokoraybawwkstyy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_DrAYfDoW8mop-G8Mzgs51w_QBE9wjjc';
const SEND_TO = 'clinic.director@physioworks.clinic';
const TABLE_LINK = 'https://supabase.com/dashboard/project/tqxlzokoraybawwkstyy/editor/17677?schema=public';
const TIME_ZONE = 'America/Los_Angeles';

function weeklyReviewEmail() {
  let flags = [];
  let problem = '';
  try {
    const res = UrlFetchApp.fetch(SUPABASE_URL + '/rest/v1/rpc/list_review_flags', {
      method: 'post',
      contentType: 'application/json',
      headers: { apikey: SUPABASE_KEY },
      payload: JSON.stringify({ p_include_done: false }),
      muteHttpExceptions: true
    });
    if (res.getResponseCode() === 200) {
      flags = JSON.parse(res.getContentText()) || [];
    } else {
      problem = 'The review list could not be read (error ' + res.getResponseCode() + '). The Supabase project may be paused: open it in the dashboard and click Restore.';
    }
  } catch (e) {
    problem = 'The review list could not be reached: ' + e.message;
  }

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const newThisWeek = flags.filter(f => new Date(f.created_at).getTime() >= weekAgo);
  const line = f => '- ' + (f.exercise_name || 'General note') + ': ' + f.note +
    ' (' + (f.reporter || 'no name') + ', ' + Utilities.formatDate(new Date(f.created_at), TIME_ZONE, 'MMM d') + ')';

  const lines = [];
  if (problem) {
    lines.push(problem, '');
  } else {
    lines.push(newThisWeek.length + ' new this week. ' + flags.length + ' open in total.', '');
    if (newThisWeek.length) {
      lines.push('New this week:');
      newThisWeek.forEach(f => lines.push(line(f)));
      lines.push('');
    }
  }
  lines.push('Open the table:', TABLE_LINK, '', 'In the app, Review list shows the same notes and lets you mark them done.');

  const subject = 'Monday check: PhysioWorks review list' + (problem ? ' (could not read the list)' : ' (' + flags.length + ' open)');
  MailApp.sendEmail(SEND_TO, subject, lines.join('\n'));
}

function createMondayTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'weeklyReviewEmail')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('weeklyReviewEmail')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(9)
    .inTimezone(TIME_ZONE)
    .create();
}
