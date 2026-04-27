# Google Apps Script Backend Setup for Lead Collection

Follow these steps to set up your Google Apps Script backend to receive form submissions from the Korvion Group website.

## A) FULL WORKING CODE (Google Apps Script)

1. Go to Google Sheets and create a new sheet. Name it **Korvion Group Leads**.
2. Rename the first tab (worksheet) at the bottom to **Leads**.
3. In the first row, add the following headers from columns A to J:
   - Full Name (A1)
   - Email Address (B1)
   - Phone Number (C1)
   - Account Type (D1)
   - Category / Niche (E1)
   - Social Media Links (F1)
   - Followers Count (G1)
   - Country / Location (H1)
   - Message / Requirements (I1)
   - Submission Date & Time (J1)
4. Click on **Extensions > Apps Script** from the top menu.
5. In the script editor that opens, delete any existing code and paste the following:

```javascript
const SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    // Parse incoming JSON data
    const data = JSON.parse(e.postData.contents);
    
    // Get the Active Spreadsheet and Sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    
    // Safety check if sheet exists
    if (!sheet) {
      return createResponse(false, 'Sheet named "' + SHEET_NAME + '" not found.');
    }
    
    // Extract Email (our unique identifier) and validate
    const email = data.email || data.emailAddress;
    if (!email) {
      return createResponse(false, 'Email address is required.');
    }
    
    // Remove formatting from the email to handle safely
    const cleanEmail = email.toString().toLowerCase().trim();
    
    // Duplicate Check based on Email
    const dataRange = sheet.getDataRange();
    const values = dataRange.getValues();
    // Assuming Email is in Column B (index 1)
    let isDuplicate = false;
    for (let i = 1; i < values.length; i++) {
       if (values[i][1].toString().toLowerCase().trim() === cleanEmail) {
         isDuplicate = true;
         break;
       }
    }
    
    if (isDuplicate) {
       return createResponse(false, 'A submission with this email already exists.');
    }
    
    // Prepare row data matching the sequence from A to J
    const rowData = [
      data.fullName || '',
      cleanEmail,
      data.phoneNumber || '',
      data.accountType || data.type || '',
      data.category || data.niche || '',
      data.socialLinks || data.link || '',
      data.followersCount || data.followers || '',
      data.country || '',
      data.message || data.details || data.goal || '',
      new Date().toISOString() // Submission Date & Time
    ];
    
    // Append the row
    sheet.appendRow(rowData);
    
    // Return Success
    return createResponse(true, 'Lead submitted successfully.');
    
  } catch (error) {
    // Handle errors globally
    return createResponse(false, 'Server Error: ' + error.message);
  }
}

// Helper to format JSON response
function createResponse(success, message) {
  const response = {
    success: success,
    message: message
  };
  return ContentService.createTextOutput(JSON.stringify(response)).setMimeType(ContentService.MimeType.JSON);
}

// Optional support for GET requests (for quick testing in browser)
function doGet(e) {
  return createResponse(true, 'Korvion Group API is active. Please use POST to submit data.');
}
```

6. Click the Save icon (💾) or press `Ctrl+S` / `Cmd+S`.

---

## B) DEPLOYMENT STEPS

1. In the Apps Script editor, click the blue **Deploy** button in the top right corner.
2. Select **New deployment**.
3. Next to "Select type" (the gear icon ⚙️), choose **Web app**.
4. Fill out the configuration:
   - **Description:** Korvion Lead Collection v1
   - **Execute as:** `Me (your-email@gmail.com)` *(This gives the script permission to write to your sheet)*
   - **Who has access:** `Anyone` *(Crucial: This allows your website to send data to it without authentication)*
5. Click **Deploy**.
6. (🚨 IMPORTANT 🚨) Google will ask for Authorization:
   - Click **Authorize access**.
   - Select your Google Account.
   - You will see a warning "Google hasn’t verified this app". Click **Advanced**.
   - Click **Go to Untitled project (unsafe)** (or whatever you named the project).
   - Click **Allow**.
7. Copy the **Web app URL** that ends with `/exec`. You will need this for your frontend.

---

## C) FRONTEND INTEGRATION EXAMPLE

Here is how you can send JSON data from the website using the `fetch` API. Note that because of CORS, you must use `mode: 'no-cors'` or have your backend configured to return CORS headers (our Apps Script uses an invisible redirect which fetch handles correctly if you don't parse the JSON response from it directly in strict mode, but standard fetch handles it well).

```javascript
// Replace with your actual deployed Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec';

async function submitLead(formData) {
  // Map your form data to the JSON structure the backend expects
  const leadData = {
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    phoneNumber: formData.get('phone') || 'N/A',
    accountType: 'Brand', // Or 'Creator', 'Agency', 'Other'
    category: formData.get('industry') || 'N/A',
    socialLinks: formData.get('website') || 'N/A',
    followersCount: 'N/A', // If applicable
    country: formData.get('country') || 'N/A',
    message: formData.get('details') || 'N/A'
  };

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8', 
        // Note: Apps Script sometimes issues CORS errors on application/json, text/plain bypasses preflight
      },
      body: JSON.stringify(leadData)
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Lead successfully saved:', result.message);
      // Show success message to user
    } else {
      console.error('Submission failed:', result.message);
      // Show error message to user
    }
  } catch (error) {
    console.error('Fetch error:', error);
  }
}
```

### 💡 Pro-tip on Google Apps Script CORS
When sending `POST` requests to Apps Script from a browser, Google may perform a redirect. Using `Content-Type: text/plain;charset=utf-8` avoids the `OPTIONS` preflight request and works flawlessly with `JSON.parse(e.postData.contents)` on the backend.
