function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'no body' });
    }
    var payload = JSON.parse(e.postData.contents);
    if (!payload || !payload.row || typeof payload.row !== 'object') {
      return jsonResponse({ ok: false, error: 'missing row' });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var lastCol = sheet.getLastColumn();
    if (lastCol < 1) {
      return jsonResponse({ ok: false, error: 'sheet has no header row' });
    }
    var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];

    var row = headers.map(function (header) {
      if (header === 'timestamp') return new Date().toISOString();
      var value = payload.row[header];
      return value == null ? '' : value;
    });

    sheet.appendRow(row);
    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  // Health check — paste the deployed URL into a browser to confirm it's live.
  return jsonResponse({ ok: true, service: 'serve-form-intake' });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
