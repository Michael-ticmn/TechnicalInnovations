/* portal.js — Client portal interactions */
'use strict';

  /* ─── Login / Logout ─── */
  function doLogin(e) {
    e.preventDefault();
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('dashboard').classList.add('active');
  }
  function doLogout() {
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('dashboard').classList.remove('active');
  }

  /* ─── Portal Tab Switching ─── */
  function switchPortalTab(tab) {
    document.querySelectorAll('.portal-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.portal-view').forEach(v => v.classList.remove('active'));
    document.querySelector(`[onclick*="${tab}"]`).classList.add('active');
    document.getElementById('view-' + tab).classList.add('active');
    // Reset invoice detail view when switching to invoices
    if (tab === 'invoices') {
      document.getElementById('invListView').classList.remove('hidden');
      document.getElementById('invDetail').classList.remove('active');
    }
  }

  /* ─── Invoice Filter ─── */
  function filterInvoices(btn, status) {
    document.querySelectorAll('.inv-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.inv-table tbody tr').forEach(row => {
      if (status === 'all') {
        row.style.display = '';
      } else {
        row.style.display = row.dataset.status === status ? '' : 'none';
      }
    });
  }

  /* ─── Invoice Data ─── */
  const invoices = {
    '1052': {
      number: 'TI-1052',
      date: 'Mar 15, 2026',
      due: 'Apr 1, 2026',
      status: 'open',
      statusLabel: 'Open',
      lines: [
        { desc: 'Monthly Managed Services — March 2026', sub: '24/7 SOC monitoring, M365 admin, device management, priority support', qty: 1, rate: 399.00, amount: 399.00 },
        { desc: 'Network Monitoring Add-On', sub: 'Extended monitoring for 4 additional switch endpoints', qty: 1, rate: 60.00, amount: 60.00 },
        { desc: 'After-Hours Support Call', sub: 'Mar 8 — VPN connectivity issue (resolved)', qty: 1, rate: 40.00, amount: 40.00 }
      ],
      subtotal: 499.00, tax: 0, total: 499.00, paid: 0, balance: 499.00
    },
    '1038': {
      number: 'TI-1038',
      date: 'Feb 20, 2026',
      due: 'Mar 7, 2026',
      status: 'overdue',
      statusLabel: 'Overdue',
      lines: [
        { desc: 'Automation Strategy Session', sub: '60-min workflow analysis & automation roadmap', qty: 1, rate: 205.00, amount: 205.00 }
      ],
      subtotal: 205.00, tax: 0, total: 205.00, paid: 0, balance: 205.00
    },
    '1025': {
      number: 'TI-1025',
      date: 'Feb 1, 2026',
      due: 'Feb 15, 2026',
      status: 'paid',
      statusLabel: 'Paid',
      lines: [
        { desc: 'Monthly Managed Services — February 2026', sub: '24/7 SOC monitoring, M365 admin, device management, priority support', qty: 1, rate: 399.00, amount: 399.00 },
        { desc: 'SharePoint Migration Support', sub: 'Assisted migration of Marketing team files to SharePoint Online', qty: 2, rate: 50.00, amount: 100.00 }
      ],
      subtotal: 499.00, tax: 0, total: 499.00, paid: 499.00, balance: 0
    },
    '1018': {
      number: 'TI-1018',
      date: 'Jan 15, 2026',
      due: 'Feb 1, 2026',
      status: 'paid',
      statusLabel: 'Paid',
      lines: [
        { desc: 'Monthly Managed Services — January 2026', sub: '24/7 SOC monitoring, M365 admin, device management, priority support', qty: 1, rate: 499.00, amount: 499.00 }
      ],
      subtotal: 499.00, tax: 0, total: 499.00, paid: 499.00, balance: 0
    },
    '1010': {
      number: 'TI-1010',
      date: 'Jan 5, 2026',
      due: 'Jan 20, 2026',
      status: 'paid',
      statusLabel: 'Paid',
      lines: [
        { desc: 'Data Analysis & Reporting Session', sub: '60-min assessment of data sources and reporting structure', qty: 1, rate: 205.00, amount: 205.00 }
      ],
      subtotal: 205.00, tax: 0, total: 205.00, paid: 205.00, balance: 0
    },
    '0998': {
      number: 'TI-0998',
      date: 'Dec 15, 2025',
      due: 'Jan 1, 2026',
      status: 'paid',
      statusLabel: 'Paid',
      lines: [
        { desc: 'Monthly Managed Services — December 2025', sub: '24/7 SOC monitoring, M365 admin, device management, priority support', qty: 1, rate: 499.00, amount: 499.00 }
      ],
      subtotal: 499.00, tax: 0, total: 499.00, paid: 499.00, balance: 0
    }
  };

  let currentInvoice = null;

  function showInvoiceDetail(id) {
    const inv = invoices[id];
    if (!inv) return;
    currentInvoice = inv;

    document.getElementById('invListView').classList.add('hidden');
    document.getElementById('invDetail').classList.add('active');

    document.getElementById('invDetailTitle').textContent = 'Invoice #' + inv.number;
    document.getElementById('invDetailMeta').innerHTML = 'Issued ' + inv.date + ' &middot; Due ' + inv.due + ' &middot; <span class="inv-status ' + inv.status + '">' + inv.statusLabel + '</span>';
    document.getElementById('invNum').textContent = inv.number;

    // Show/hide pay button
    const actions = document.getElementById('invDetailActions');
    if (inv.balance > 0) {
      actions.innerHTML = '<button class="inv-download-btn">📄 Download PDF</button><button class="inv-pay-btn" onclick="openPayModal()">💳 Pay $' + inv.balance.toFixed(2) + '</button>';
    } else {
      actions.innerHTML = '<button class="inv-download-btn">📄 Download PDF</button><span class="inv-status paid" style="font-size:0.75rem;padding:0.4rem 1rem;">Paid in Full</span>';
    }

    // Line items
    const tbody = document.getElementById('invLinesBody');
    tbody.innerHTML = inv.lines.map(l =>
      '<tr><td><div class="inv-line-desc">' + l.desc + '</div><div class="inv-line-sub">' + l.sub + '</div></td><td data-rate="$' + l.rate.toFixed(2) + '">' + l.qty + '</td><td>$' + l.rate.toFixed(2) + '</td><td>$' + l.amount.toFixed(2) + '</td></tr>'
    ).join('');

    // Totals
    const totals = document.getElementById('invTotals');
    let html = '<div class="inv-total-row"><span>Subtotal</span><span>$' + inv.subtotal.toFixed(2) + '</span></div>';
    html += '<div class="inv-total-row"><span>Tax</span><span>$' + inv.tax.toFixed(2) + '</span></div>';
    html += '<div class="inv-total-row grand"><span>Total</span><span>$' + inv.total.toFixed(2) + '</span></div>';
    if (inv.paid > 0) {
      html += '<div class="inv-total-row"><span>Paid</span><span style="color:var(--success)">-$' + inv.paid.toFixed(2) + '</span></div>';
    }
    html += '<div class="inv-total-row balance-due"><span>Balance Due</span><span style="color:' + (inv.balance > 0 ? 'var(--white)' : 'var(--success)') + '">$' + inv.balance.toFixed(2) + '</span></div>';
    totals.innerHTML = html;
  }

  function backToInvoiceList() {
    document.getElementById('invListView').classList.remove('hidden');
    document.getElementById('invDetail').classList.remove('active');
  }

  /* ─── Payment Modal ─── */
  function openPayModal() {
    if (!currentInvoice) return;
    const amt = currentInvoice.balance.toFixed(2);
    document.getElementById('payAmountDisplay').textContent = '$' + amt;
    document.getElementById('payBtnAmount').textContent = amt;
    document.getElementById('paySuccessAmount').textContent = '$' + amt;
    document.getElementById('payForm').classList.remove('hidden');
    document.getElementById('paySuccess').classList.remove('active');
    document.getElementById('payOverlay').classList.add('active');
  }

  function closePayModal(e) {
    if (e && e.target !== document.getElementById('payOverlay')) return;
    document.getElementById('payOverlay').classList.remove('active');
  }

  function processPayment() {
    document.getElementById('payForm').classList.add('hidden');
    document.getElementById('paySuccess').classList.add('active');
  }

  /* ─── Ticket Creation ─── */
  let nextTicketId = 1250;

  function openTktModal() {
    // Reset form
    document.getElementById('tktForm').classList.remove('hidden');
    document.getElementById('tktSuccess').classList.remove('active');
    document.getElementById('tktSubject').value = '';
    document.getElementById('tktPriority').value = 'medium';
    document.getElementById('tktCategory').value = 'software';
    document.getElementById('tktDesc').value = '';
    document.getElementById('tktOverlay').classList.add('active');
    setTimeout(() => document.getElementById('tktSubject').focus(), 300);
  }

  function closeTktModal(e) {
    if (e && e.target !== document.getElementById('tktOverlay')) return;
    document.getElementById('tktOverlay').classList.remove('active');
  }

  function closeTktAndViewTickets() {
    closeTktModal();
    switchPortalTab('tickets');
  }

  function updatePriorityPreview() {
    // visual feedback could go here if needed
  }

  function submitTicket() {
    const subject = document.getElementById('tktSubject').value.trim();
    const priority = document.getElementById('tktPriority').value;
    const category = document.getElementById('tktCategory').value;
    const desc = document.getElementById('tktDesc').value.trim();

    if (!subject) {
      document.getElementById('tktSubject').focus();
      document.getElementById('tktSubject').style.borderColor = 'var(--danger)';
      setTimeout(() => document.getElementById('tktSubject').style.borderColor = '', 2000);
      return;
    }
    if (!desc) {
      document.getElementById('tktDesc').focus();
      document.getElementById('tktDesc').style.borderColor = 'var(--danger)';
      setTimeout(() => document.getElementById('tktDesc').style.borderColor = '', 2000);
      return;
    }

    nextTicketId++;
    const ticketNum = 'TI-' + nextTicketId;

    // Show success state
    document.getElementById('tktForm').classList.add('hidden');
    document.getElementById('tktSuccess').classList.add('active');
    document.getElementById('tktNewNumber').textContent = ticketNum;
    document.getElementById('tktSuccessSubject').textContent = '"' + subject + '"';

    // Add to tickets list
    const list = document.getElementById('ticketsList');
    const priorityClass = priority === 'critical' ? 'high' : priority;
    const priorityLabel = priority.charAt(0).toUpperCase() + priority.slice(1);
    const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1);
    const newTicketHtml = `
      <div class="ticket-item" data-status="open" style="animation: fadeUp 0.4s ease;">
        <div class="ticket-status-dot open"></div>
        <div class="ticket-info">
          <div class="ticket-title">${subject}</div>
          <div class="ticket-meta">${ticketNum} &middot; ${categoryLabel} &middot; Just now</div>
        </div>
        <div class="ticket-priority ${priorityClass}">${priorityLabel}</div>
      </div>`;
    list.insertAdjacentHTML('afterbegin', newTicketHtml);
    updateTicketCounts();

    // Update open tickets count on Overview status card
    const statusCards = document.querySelectorAll('.dash-status-card');
    statusCards.forEach(card => {
      const label = card.querySelector('.dash-status-label');
      if (label && label.textContent === 'Open Tickets') {
        const valEl = card.querySelector('.dash-status-value');
        const current = parseInt(valEl.textContent) || 0;
        valEl.textContent = current + 1;
      }
    });

    // Add to recent activity on Overview
    const activityPanel = document.querySelector('#view-overview .dash-panel-body');
    if (activityPanel) {
      const activityHtml = `
        <div class="activity-item" style="animation: fadeUp 0.4s ease;">
          <div class="activity-icon">🎫</div>
          <div>
            <div class="activity-text"><strong>Ticket ${ticketNum} created</strong> — ${subject}</div>
            <div class="activity-time">Just now</div>
          </div>
        </div>`;
      activityPanel.insertAdjacentHTML('afterbegin', activityHtml);
    }
  }

  /* ─── Ticket Filtering ─── */
  function filterTickets(btn, status) {
    document.querySelectorAll('#tktFilters .inv-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#ticketsList .ticket-item').forEach(item => {
      if (status === 'all') {
        item.classList.remove('hidden');
      } else {
        item.classList.toggle('hidden', item.dataset.status !== status);
      }
    });
  }

  function updateTicketCounts() {
    const items = document.querySelectorAll('#ticketsList .ticket-item');
    let open = 0, progress = 0, resolved = 0, total = 0;
    items.forEach(item => {
      total++;
      const s = item.dataset.status;
      if (s === 'open') open++;
      else if (s === 'progress') progress++;
      else if (s === 'resolved') resolved++;
    });

    // Update summary cards
    document.getElementById('tktCountOpen').textContent = open;
    document.getElementById('tktCountProgress').textContent = progress;
    document.getElementById('tktCountResolved').textContent = resolved;
    document.getElementById('tktCountTotal').textContent = total;

    // Update filter button counts
    const filterBtns = document.querySelectorAll('#tktFilters .inv-filter-btn');
    const counts = { all: total, open: open, progress: progress, resolved: resolved };
    filterBtns.forEach(btn => {
      const onclick = btn.getAttribute('onclick');
      const match = onclick.match(/'(\w+)'/);
      if (match) {
        const countEl = btn.querySelector('.tkt-filter-count');
        if (countEl) countEl.textContent = counts[match[1]] || 0;
      }
    });
  }
