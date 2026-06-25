export function openSecurePopup({ client, policy, actionType }) {
  const key = `popup_data_${Date.now()}`;
  const payload = JSON.stringify({ client, policy, actionType });
  sessionStorage.setItem(key, payload);

  const popupUrl = `about:blank`;
  const win = window.open(
    popupUrl,
    '_blank',
    'width=780,height=620,resizable=no,scrollbars=yes,toolbar=no,menubar=no,location=no,status=no'
  );

  if (!win) {
    sessionStorage.removeItem(key);
    alert('Popup blocked. Please allow popups for this site and try again.');
    return;
  }

  const data = JSON.parse(sessionStorage.getItem(key));
  sessionStorage.removeItem(key);

  const { client: c, policy: p, actionType: action } = data;

  const actionTitle =
    action === 'renew' ? 'Policy Renewal' :
    action === 'endorse' ? 'Policy Endorsement' :
    'Payment Receipt';

  const confirmationContent =
    action === 'renew'
      ? `<div class="confirm-box success">
           <div class="confirm-icon">&#10003;</div>
           <div class="confirm-text">
             <strong>Renewal Request Submitted</strong><br/>
             Policy <span class="highlight">${p.policyNumber}</span> has been queued for renewal.<br/>
             A confirmation will be sent to <span class="highlight">${c.email}</span>.
           </div>
         </div>`
      : action === 'endorse'
      ? `<div class="confirm-box info">
           <div class="confirm-icon">&#9432;</div>
           <div class="confirm-text">
             <strong>Endorsement Request Initiated</strong><br/>
             An endorsement has been initiated for policy <span class="highlight">${p.policyNumber}</span>.<br/>
             The carrier <span class="highlight">${p.carrier}</span> will be notified within 24 hours.
           </div>
         </div>`
      : `<table class="receipt-table">
           <thead><tr><th>Description</th><th>Amount</th></tr></thead>
           <tbody>
             <tr><td>${p.type} Insurance Premium</td><td>&#8377;${p.paymentInfo.amountPaid.toLocaleString('en-IN')}</td></tr>
             <tr><td>Payment Mode</td><td>${p.paymentInfo.mode}</td></tr>
             <tr><td>Receipt Number</td><td>${p.paymentInfo.receiptNumber}</td></tr>
             <tr class="total-row"><td><strong>Total Paid</strong></td><td><strong>&#8377;${p.paymentInfo.amountPaid.toLocaleString('en-IN')}</strong></td></tr>
           </tbody>
         </table>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${actionTitle} — AMS360</title>
  <style>
    * { user-select: none; -webkit-user-select: none; box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f4f6f9; color: #1e293b; font-size: 14px; }
    .popup-wrap { max-width: 720px; margin: 0 auto; padding: 20px; }

    /* Header */
    .popup-header { background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0e7490 100%); color: #fff; padding: 18px 24px; border-radius: 8px 8px 0 0; display: flex; align-items: center; justify-content: space-between; }
    .popup-header .logo { font-size: 22px; font-weight: 800; letter-spacing: 1px; }
    .popup-header .logo span { color: #67e8f9; }
    .popup-header .action-badge { background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); border-radius: 20px; padding: 4px 14px; font-size: 12px; font-weight: 600; letter-spacing: 0.5px; }

    /* Sections */
    .popup-body { background: #fff; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px; padding: 0; }
    .section { padding: 16px 24px; border-bottom: 1px solid #f1f5f9; }
    .section:last-child { border-bottom: none; }
    .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #7c3aed; margin-bottom: 12px; display: flex; align-items: center; gap: 6px; }
    .section-title::after { content: ''; flex: 1; height: 1px; background: linear-gradient(to right, #7c3aed22, transparent); }

    /* Grid */
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 24px; }
    .info-item label { display: block; font-size: 11px; color: #94a3b8; margin-bottom: 2px; font-weight: 500; }
    .info-item span { display: block; font-weight: 600; color: #1e293b; }

    /* Status badge */
    .status-badge { display: inline-block; padding: 3px 10px; border-radius: 12px; font-size: 11px; font-weight: 700; }
    .status-active { background: #dcfce7; color: #166534; }
    .status-expiring { background: #fef9c3; color: #854d0e; }
    .status-expired { background: #fee2e2; color: #991b1b; }

    /* Confirm box */
    .confirm-box { display: flex; align-items: flex-start; gap: 14px; padding: 14px 18px; border-radius: 8px; }
    .confirm-box.success { background: #f0fdf4; border: 1px solid #86efac; }
    .confirm-box.info { background: #eff6ff; border: 1px solid #93c5fd; }
    .confirm-icon { font-size: 22px; line-height: 1; margin-top: 2px; }
    .confirm-box.success .confirm-icon { color: #16a34a; }
    .confirm-box.info .confirm-icon { color: #2563eb; }
    .confirm-text { line-height: 1.6; }
    .highlight { font-weight: 700; color: #0f172a; }

    /* Receipt table */
    .receipt-table { width: 100%; border-collapse: collapse; font-size: 13px; }
    .receipt-table th { background: #f8fafc; text-align: left; padding: 8px 12px; font-weight: 700; color: #475569; border-bottom: 2px solid #e2e8f0; }
    .receipt-table td { padding: 8px 12px; border-bottom: 1px solid #f1f5f9; }
    .receipt-table .total-row td { background: #f8fafc; border-top: 2px solid #e2e8f0; }

    /* Close button */
    .close-wrap { padding: 16px 24px; text-align: center; background: #f8fafc; border-radius: 0 0 8px 8px; }
    .close-btn { background: linear-gradient(135deg, #7c3aed, #0891b2); color: #fff; border: none; padding: 10px 36px; border-radius: 6px; font-size: 14px; font-weight: 700; cursor: pointer; letter-spacing: 0.5px; }
    .close-btn:hover { opacity: 0.9; }

    /* Watermark */
    .watermark { text-align: center; font-size: 10px; color: #cbd5e1; padding: 8px; letter-spacing: 0.5px; }
  </style>
</head>
<body>
<div class="popup-wrap">
  <div class="popup-header">
    <div class="logo">AMS<span>360</span></div>
    <div class="action-badge">${actionTitle.toUpperCase()}</div>
  </div>

  <div class="popup-body">
    <!-- Section 1: Policy Summary -->
    <div class="section">
      <div class="section-title">Policy Summary</div>
      <div class="info-grid">
        <div class="info-item"><label>Policy Number</label><span>${p.policyNumber}</span></div>
        <div class="info-item"><label>Policy Type</label><span>${p.type}</span></div>
        <div class="info-item"><label>Carrier</label><span>${p.carrier}</span></div>
        <div class="info-item"><label>Status</label>
          <span>
            <span class="status-badge ${p.status === 'Active' ? 'status-active' : p.status === 'Expiring Soon' ? 'status-expiring' : 'status-expired'}">${p.status}</span>
          </span>
        </div>
        <div class="info-item"><label>Effective Date</label><span>${p.effectiveDate}</span></div>
        <div class="info-item"><label>Expiry Date</label><span>${p.expiryDate}</span></div>
      </div>
    </div>

    <!-- Section 2: Client Info -->
    <div class="section">
      <div class="section-title">Client Information</div>
      <div class="info-grid">
        <div class="info-item"><label>Full Name</label><span>${c.name}</span></div>
        <div class="info-item"><label>Phone</label><span>${c.phone}</span></div>
        <div class="info-item"><label>Address</label><span>${c.address.line1}, ${c.address.city}, ${c.address.state} – ${c.address.zip}</span></div>
        <div class="info-item"><label>Email</label><span>${c.email}</span></div>
      </div>
    </div>

    <!-- Section 3: Payment Information -->
    <div class="section">
      <div class="section-title">Payment Information</div>
      <div class="info-grid">
        <div class="info-item"><label>Payment Mode</label><span>${p.paymentInfo.mode}</span></div>
        <div class="info-item"><label>Premium Amount</label><span>&#8377;${p.premium.toLocaleString('en-IN')}</span></div>
        <div class="info-item"><label>Amount Paid</label><span>&#8377;${p.paymentInfo.amountPaid.toLocaleString('en-IN')}</span></div>
        <div class="info-item"><label>Last Payment Date</label><span>${p.paymentInfo.lastPaymentDate}</span></div>
        <div class="info-item"><label>Receipt Number</label><span>${p.paymentInfo.receiptNumber}</span></div>
      </div>
    </div>

    <!-- Section 4: Action Confirmation -->
    <div class="section">
      <div class="section-title">
        ${action === 'renew' ? 'Renewal Confirmation' : action === 'endorse' ? 'Endorsement Confirmation' : 'Receipt Details'}
      </div>
      ${confirmationContent}
    </div>
  </div>

  <div class="close-wrap">
    <button class="close-btn" onclick="window.close()">Close Window</button>
  </div>

  <div class="watermark">AMS360 Insurance Agency Portal &mdash; Confidential &mdash; Not for distribution</div>
</div>

<script>
  // Disable right-click
  document.addEventListener('contextmenu', function(e) { e.preventDefault(); });

  // Block DevTools keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    if (e.key === 'F12') e.preventDefault();
    if (e.ctrlKey && e.shiftKey && ['I','C','J'].includes(e.key)) e.preventDefault();
    if (e.ctrlKey && e.key === 'U') e.preventDefault();
  });

  // DevTools size detection — blank the window if opened
  setInterval(function() {
    var threshold = 160;
    if (window.outerWidth - window.innerWidth > threshold ||
        window.outerHeight - window.innerHeight > threshold) {
      document.body.innerHTML = '<h2 style="color:red;text-align:center;margin-top:40vh;font-family:sans-serif">Access Restricted</h2>';
    }
  }, 1000);
<\/script>
</body>
</html>`;

  win.document.write(html);
  win.document.close();
}
