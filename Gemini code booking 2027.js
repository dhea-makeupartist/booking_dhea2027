function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const folderName = "Dhea_MUA_Backup_2027";
    const folders = DriveApp.getFoldersByName(folderName);
    const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

    const stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd_HH-mm");
    const fileName = `daftar-booking-dhea-2027_${stamp}.json`;
    const file = folder.createFile(fileName, JSON.stringify(payload, null, 2), MimeType.PLAIN_TEXT);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, fileName: file.getName(), id: file.getId() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}