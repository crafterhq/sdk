# 🎫 Support Tickets Module (`crafter.tickets`)

Lets users open support tickets to the staff through the site, exchange messages, and close and reopen tickets.

> **Headless storefronts:** use `crafter.v1.tickets` (customer token, public `/v1` API) instead of `mode: 'direct'`.
> See [18. Public API v1](18-public-api-v1.md#tickets-customer-token). Liquid themes keep using `crafter.tickets`.

---

## 📌 Methods and Usage Examples

### 1. `list()` & `get(ticketId)`
Fetches all of the user's support tickets or the full message history of a single ticket.

* **HTTP Route:** `GET /v2/tickets` & `GET /v2/tickets/:ticketId`
* **Returns:** `Ticket[]` / `Ticket`
  ```typescript
  interface Ticket {
    id: string;
    title: string;
    category?: string;
    categoryDetails?: { id: string; name: string };
    status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | 'REOPENED';
    createdByUserId: string;
    createdByUser?: { id: string; username: string };
    messages?: Array<{
      id?: string;
      senderId?: string;
      content: Record<string, any> | string;
      sender?: { id: string; username: string; email: string | null };
      createdAt: string;
    }>;
    createdAt: string;
    updatedAt?: string;
  }
  ```
* **Example usage:**
  ```javascript
  const tickets = await crafter.tickets.list();
  tickets.forEach(ticket => {
    console.log(`[${ticket.status}] #${ticket.id.slice(0, 8)} - ${ticket.title}`);
  });
  ```

---

### 2. `getCategories()`
Fetches the department/category list to choose from when creating a support ticket.

* **HTTP Route:** `GET /v2/tickets/categories`
* **Returns:** `TicketCategory[]` (`id, name, description`)
* **Example:**
  ```javascript
  const categories = await crafter.tickets.getCategories();
  const select = document.querySelector('#category-select');
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.text = cat.name;
    select.appendChild(opt);
  });
  ```

---

### 3. `create(data)`
Creates a new support ticket.

* **HTTP Route:** `POST /v2/tickets`
* **Input:**
  ```typescript
  interface CreateTicketDto {
    title: string;
    categoryId: string; // Required!
    message: string;
    attachments?: Array<string | { id: string }>; // uploads from uploadAttachment(), max 5
  }
  ```
* **Example usage:**
  ```javascript
  const newTicket = await crafter.tickets.create({
    title: 'My credit did not arrive after paying',
    categoryId: 'billing-category-id',
    message: 'Hello, I paid via PayTR 10 minutes ago but my balance was not updated.'
  });

  console.log('Ticket opened, ID:', newTicket.id);
  ```

---

### 4. `reply(ticketId, message | { message, attachments? })`
Sends a new reply message to an open support ticket, optionally with attachments.

* **HTTP Route:** `POST /v2/tickets/:ticketId/reply`
* **Example usage:**
  ```javascript
  const updatedTicket = await crafter.tickets.reply('ticket-123', 'Thanks, that worked.');

  // With a file: upload first, then send the upload in `attachments`
  const receipt = await crafter.tickets.uploadAttachment(fileInput.files[0]);
  await crafter.tickets.reply('ticket-123', { message: 'The receipt is attached.', attachments: [receipt] });
  ```

---

### 4a. `uploadAttachment(file, filename?)` & `getAttachment(ticketId, attachmentId)`
Uploads one image (PNG, JPG, WEBP) or PDF up to 10 MB for a later `create()` or `reply()` (use it within 24 hours;
at most 5 per message). Attachment URLs on messages are signed for 5 minutes; `getAttachment()` returns a fresh one.

* **HTTP Route:** `POST /v2/tickets/attachments` (multipart, field `file`) & `GET /v2/tickets/:ticketId/attachments/:attachmentId`
* **Returns:** `{ id, name, size, contentType, url, expiresAt }`

---

### 5. `close(ticketId, reason?)` & `open(ticketId)`
Closes the support ticket, or reopens it if it was not resolved.

* **HTTP Route:** `POST /v2/tickets/:ticketId/close` & `POST /v2/tickets/:ticketId/reopen` (`open()` and `reopen()` are the same)
* **Example usage:**
  ```javascript
  // Close the ticket:
  await crafter.tickets.close('ticket-123', 'My issue is resolved, thanks.');

  // Reopen:
  await crafter.tickets.open('ticket-123');
  ```
