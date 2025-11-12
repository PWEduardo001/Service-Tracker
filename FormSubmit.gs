/**
 * This function runs automatically when a new response is submitted to Form 1.
 * It rearranges the data and syncs it to the "Service Attendance" sheet.
 */
function syncAndRearrangeData(e) {
  
  // --- CONFIGURATION ---
  const destinationSpreadsheetId = '1BU9daE89exNaVnyZMbQpCtee0I5RMAUvLVO9jt-XMI4';
  const destinationTabName = 'Service Attendance';
  
  // --- DO NOT EDIT BELOW THIS LINE ---

  try {
    const destSpreadsheet = SpreadsheetApp.openById(destinationSpreadsheetId);
    const destSheet = destSpreadsheet.getSheetByName(destinationTabName);

    if (!destSheet) {
      Logger.log('Error: Destination tab "' + destinationTabName + '" not found.');
      return;
    }

    // Get the submitted answers from the Form 1 submission.
    // e.values is an array where e.values[0] is Timestamp, e.values[1] is Email, etc.
    const timestamp = e.values[0];
    const email = e.values[1];
    const firstName = e.values[2];
    const lastName = e.values[3];
    const serviceToAttend = e.values[4];

    // Create a "Full Name" by combining first and last names.
    const fullName = firstName + ' ' + lastName;

    // Build the new row in the exact column order you want.
    // We create an empty row with enough space (e.g., for columns A through I).
    const newRow = new Array(9).fill(''); // Creates an empty array for 9 columns (A-I)
    
    // Place the data into the correct columns (array positions start at 0).
    newRow[1] = fullName;          // Column B (position 1)
    newRow[2] = firstName;         // Column C (position 2)
    newRow[3] = lastName;          // Column D (position 3)
    newRow[4] = serviceToAttend;   // Column E (position 4)
    newRow[6] = email;             // Column G (position 6)
    newRow[8] = timestamp;         // Column I (position 8)

    // Append the newly arranged row to the destination sheet.
    destSheet.appendRow(newRow);
    
    Logger.log('Successfully synced and rearranged response to "' + destSheet.getName() + '".');

  } catch (error) {
    Logger.log('Error during sync: ' + error.toString());
  }
}
