# Deploying the Vistecs website to cPanel

- **Server:** Apache + PHP 8.4 (shared cPanel hosting). There is no Node.js on the server: you
  build the site on your own computer, then upload the result.
- **Address:** `https://test.vistecs.com`, document root `public_html/test`.
- **Contact form:** posts JSON to `/api/contact.php`, which sends the email with PHP's own
  `mail()` through the server's mail system. No mailbox login, no password, no config file.
  - To: `info@vistecs.com`
  - From: `Vistecs Website <info@vistecs.com>`
  - Reply-To: the email the visitor typed in the form
  - At most 5 messages per visitor per hour; bots that fill in the hidden `website` field
    get a "sent" reply but nothing is sent.

---

## 1. Build the site

On your computer, in the project folder:

```sh
npm install        # first time only
npm run build
```

This creates the `dist` folder. Everything to upload is inside it:

```
dist/
  .htaccess          page addresses (/about, /services, /contact) + security
  index.html
  assets/            the built code and styles
  images/  Document/  Video/  favicon.svg
  api/
    .htaccess        lets visitors reach contact.php only
    contact.php      the contact form script
```

## 2. Upload the files

1. On your computer, open `dist`, select **everything inside it** (not the `dist` folder
   itself) and compress it into a zip file.
2. cPanel > **File Manager** > open `public_html/test` > **Upload** the zip.
3. Right-click the zip > **Extract** into `public_html/test`, then delete the zip.
4. File Manager > **Settings** > tick **Show Hidden Files**, and check that `.htaccess` is in
   `public_html/test` and `api/.htaccess` in `public_html/test/api`.

Do not upload `src/`, `node_modules/` or `mail-test.php` with the site.

Updating the site later: build again and upload the same way, overwriting. Old files in
`assets/` can be deleted (they get new names after each build).

Folder names are case-sensitive on the server: `Document` is not the same as `document`.

## 3. Make sure the emails arrive (once)

`mail()` hands the email to the server, which then delivers it. Two cPanel settings decide
whether it reaches the inbox:

1. **Email Deliverability**: SPF and DKIM for `vistecs.com` should show as valid. If not,
   press *Repair*. Without them the enquiries may land in spam or be rejected.
2. **Email Routing** for `vistecs.com`:
   - `info@vistecs.com` is a mailbox on this cPanel: **Local Mail Exchanger**.
   - `info@vistecs.com` is hosted elsewhere (Google Workspace, Microsoft 365, another
     server): **Remote Mail Exchanger**. Otherwise the server keeps the email for itself
     and it never reaches the real inbox.

## 4. Test the live site

1. Open `https://test.vistecs.com/about` and press refresh. The page should load, not show
   *404 Not Found*. (This checks `.htaccess`.)
2. Open `https://test.vistecs.com/api/contact.php` in the browser. You should see
   `{"message":"Method not allowed."}`: PHP is working. (A browser visit is a GET request;
   the form uses POST.)
3. Open `https://test.vistecs.com/api/.htaccess`. You should see *403 Forbidden*.
4. On the Contact page, send a message using a different email address from the company
   one (e.g. a personal Gmail). Within a minute `info@vistecs.com` should receive
   "New website enquiry". Press **Reply**: it should be addressed to the email typed in
   the form.
5. Not in the inbox? Check spam, then step 3.

`mail-test.php` (in the project folder) is a one-off server test: if you upload it, open it
once and then delete it from the server.

## Troubleshooting

| What you see | What to check |
|---|---|
| *"We could not send your message. Please email us directly."* | cPanel > **Metrics > Errors**, or `error_log` in `public_html/test/api`. `Contact form: mail() failed` means the server refused to send: ask the host whether PHP `mail()` is enabled. |
| The form says sent, but nothing arrives | Spam folder, then step 3 (Email Routing, SPF, DKIM). cPanel > **Track Delivery** shows what happened to each email. |
| *"Too many messages. Please try again later..."* | The limit: 5 per visitor per hour. Wait, or change `MAX_PER_HOUR` in `contact.php`. |
| *500 Internal Server Error* on every page right after uploading | The host does not allow `Options` in `.htaccess`: delete the line `Options -Indexes`. |
| `/about` shows 404 when refreshed | `.htaccess` is missing (hidden files, step 2.4). |
| `contact.php` downloads or shows code | PHP is off for the subdomain: cPanel > MultiPHP Manager. |

## Testing on your own computer

`npm run php` (PHP's built-in server for `/api`, port 8000) next to `npm run dev`: Vite passes
`/api` requests on to PHP. Validation, the honeypot and the rate limit can be tested this way;
actually sending needs a mail setup that a Windows PC usually does not have, so expect
*"We could not send your message"* for a valid message.

## Before going live

- [ ] The PDFs in `Document/` have personal IC numbers removed or approved for publishing.
- [ ] The old Node backend's Gmail app password has been revoked in the Google account
      (Google Account > Security > App passwords). The old backend is kept only as a backup
      at `C:\Users\User\glosev-vue-backend.backup-express`.
