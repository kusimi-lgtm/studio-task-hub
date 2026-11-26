/**
 * Studio Task Hub — Google Apps Script Backend
 * Tempelkan kode ini di Extensions -> Apps Script pada Google Sheet kamu,
 * lalu Deploy as Web App (Execute as: Me, Who has access: Anyone).
 */

const SHEET_NAMES = {
  STATE: 'Studio_State_JSON',
  DAILY_LOG: 'Daily_Tasks_View',
  KPI_LOG: 'KPI_View',
};

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length) {
      sheet.appendRow(headers);
    }
  }
  return sheet;
}

function readFullState(ss) {
  const sheet = getOrCreateSheet(ss, SHEET_NAMES.STATE, ['key', 'json_value', 'updated_at']);
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === 'main_state' && rows[i][1]) {
      return JSON.parse(rows[i][1]);
    }
  }
  return null;
}

function writeReadableViews(ss, state) {
  // Update readable Daily_Tasks_View sheet so team/Koordinator can also inspect in Google Drive
  const dailySheet = getOrCreateSheet(ss, SHEET_NAMES.DAILY_LOG, [
    'ID', 'Tanggal', 'Role', 'Judul', 'Deskripsi', 'Selesai', 'Rutin'
  ]);
  dailySheet.clearContents();
  dailySheet.appendRow(['ID', 'Tanggal', 'Role', 'Judul', 'Deskripsi', 'Selesai', 'Rutin']);
  (state.dailyTasks || []).forEach((t) => {
    dailySheet.appendRow([t.id, t.date, t.role, t.title, t.desc || '', t.done ? 'YA' : 'BELUM', t.isRoutine ? 'YA' : 'TIDAK']);
  });

  // Update readable KPI_View sheet
  const kpiSheet = getOrCreateSheet(ss, SHEET_NAMES.KPI_LOG, [
    'ID', 'Role', 'Target KPI', 'Saat Ini', 'Target', 'Satuan', 'Bulan'
  ]);
  kpiSheet.clearContents();
  kpiSheet.appendRow(['ID', 'Role', 'Target KPI', 'Saat Ini', 'Target', 'Satuan', 'Bulan']);
  (state.kpis || []).forEach((k) => {
    kpiSheet.appendRow([k.id, k.role, k.title, k.current, k.target, k.unit, k.month]);
  });
}

function filterStateForRole(state, role) {
  if (!state) return null;
  if (role === 'koordinator') return state;

  // Enforce privacy on server-side: Admin & Ilustrator NEVER receive Koordinator items
  return {
    ...state,
    kpis: (state.kpis || []).filter((k) => k.role !== 'koordinator'),
    weeklyTasks: (state.weeklyTasks || []).filter((w) => w.role !== 'koordinator'),
    dailyTasks: (state.dailyTasks || []).filter((d) => d.role !== 'koordinator'),
    routineTemplates: (state.routineTemplates || []).filter((r) => r.role !== 'koordinator'),
  };
}

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  try {
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;

    if (action === 'getData') {
      const state = readFullState(ss);
      return ContentService.createTextOutput(
        JSON.stringify({ ok: true, state: filterStateForRole(state, payload.role) })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    if (action === 'saveState') {
      const incoming = payload.state;
      const existing = readFullState(ss) || {};

      // If non-koordinator saves, preserve hidden koordinator items from existing state
      let merged = incoming;
      if (payload.role !== 'koordinator' && existing) {
        merged = {
          ...incoming,
          users: existing.users || incoming.users,
          kpis: [
            ...(existing.kpis || []).filter((k) => k.role === 'koordinator'),
            ...(incoming.kpis || []).filter((k) => k.role !== 'koordinator'),
          ],
          weeklyTasks: [
            ...(existing.weeklyTasks || []).filter((w) => w.role === 'koordinator'),
            ...(incoming.weeklyTasks || []).filter((w) => w.role !== 'koordinator'),
          ],
          dailyTasks: [
            ...(existing.dailyTasks || []).filter((d) => d.role === 'koordinator'),
            ...(incoming.dailyTasks || []).filter((d) => d.role !== 'koordinator'),
          ],
          routineTemplates: [
            ...(existing.routineTemplates || []).filter((r) => r.role === 'koordinator'),
            ...(incoming.routineTemplates || []).filter((r) => r.role !== 'koordinator'),
          ],
        };
      }

      const sheet = getOrCreateSheet(ss, SHEET_NAMES.STATE, ['key', 'json_value', 'updated_at']);
      const rows = sheet.getDataRange().getValues();
      let foundRow = -1;
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][0] === 'main_state') {
          foundRow = i + 1;
          break;
        }
      }
      const now = new Date().toISOString();
      const jsonStr = JSON.stringify(merged);
      if (foundRow > 0) {
        sheet.getRange(foundRow, 2, 1, 2).setValues([[jsonStr, now]]);
      } else {
        sheet.appendRow(['main_state', jsonStr, now]);
      }

      writeReadableViews(ss, merged);

      return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
        ContentService.MimeType.JSON
      );
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: 'Unknown action' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
