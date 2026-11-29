# Radiance Coaching

Website for **Radiance Coaching** by Anne Kibet, PCC Certified Coach.
*Healing, wholeness and hope.*

Built with React, Tailwind CSS 4, Framer Motion and Lucide React.

## What is in it

- A one-page site: hero, the three services (Life Coaching, Grief and End-of-Life Coaching, Betrayal Trauma Coaching), a free discovery call for people who are not sure what they need, approach, about Anne, how coaching works, FAQ and contact.
- An animated booking window with its own calendar and time slots (East Africa Time, with the visitor's local time shown beside each slot).
- A payment step with animated **M-Pesa**, **Card** and **US dollars** options.
- A confirmation screen showing the booking details.
- A free **webinar** section with the poster (it leans toward the mouse and its button is clickable), leading to a `/webinar/` sign-up page where people enter their name and email and receive a confirmation email with the Google Meet link.
- Keyboard-friendly, screen-reader labelled, respects reduced-motion settings, works on phones.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run preview
```

Needs Node 20.19 or newer.

`npm run dev` always runs payments in **preview mode** so you can click through every payment option. Nothing is charged or sent in preview mode.

### Light and dark mode

A sun/moon button in the header switches between light and dark. The choice is remembered on that device. Until someone chooses, the site follows the device's own setting. The colours for both modes live at the top of `src/index.css` (the `:root[data-theme='dark']` block), so a colour can be changed in one place.

## Edit your content

| What | Where |
| --- | --- |
| Name, email, tagline, photo, services, session lengths and the session price | `src/config/site.js` |
| Working days and hours, notice period, days off | `src/config/site.js` (`AVAILABILITY`) |
| Headline, service descriptions, FAQ, process steps | `src/config/content.js` |
| Real client testimonials (section stays hidden until you add some) | `src/config/content.js` (`TESTIMONIALS`) |
| Webinar title, dates, time, poster and topics | `src/config/site.js` (`WEBINAR`), `src/config/content.js` (`WEBINAR_TOPICS`), poster files in `public/webinars/` |
| Colours and fonts | `src/index.css` (`@theme`) |

Anne's photo is `public/anne.jpg` (replace the file to change it). The two credential badges are in `public/badges/` and listed in `CREDENTIALS` in `src/config/site.js`.

The 5-session package is set by `PACKAGE` in `src/config/site.js` (`sessions: 5`, `discountPerSessionKes: 250`). With the default KSh 5,000 session that is KSh 4,750 each, KSh 23,750 in total. The client picks the first session when booking and Anne arranges the other sessions by email. Prices appear only at checkout.

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repository go to **Settings, Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes the site on every push.

## Turn on real bookings and payments

Everything below is optional and is set with environment variables (see `.env.example`). Locally, copy it to `.env`. On GitHub, add them under **Settings, Secrets and variables, Actions, Variables**. These values become public once the site is built, so **never put secret keys in them**.

Until you set something up, that payment method shows as "Not set up" on the live site. If no method is set up, visitors can still request a time and pay by email.

### Receiving booking requests and messages

Bookings and contact messages are sent from the page itself, with no email app involved. Out of the box they go through [FormSubmit](https://formsubmit.co), a free form-to-email service, to `info.radiancecoaching@gmail.com`.

**One-time setup:** FormSubmit needs the inbox owner to confirm the address. After the site is live, send yourself a test message from the contact form, then open the email FormSubmit sends to `info.radiancecoaching@gmail.com` and click its confirmation link (check spam too). Until that is done, messages do not arrive and visitors see a "did not send" message with Anne's email as a fallback. FormSubmit's confirmation email also gives you a private random address; if you like, set `VITE_FORM_ENDPOINT=https://formsubmit.co/ajax/<that random address>` so Anne's email is not part of the endpoint.

To use another service (for example Formspree), set `VITE_FORM_ENDPOINT` to its URL. It must accept a JSON POST.

### Bookings and confirmation emails (the booking helper)

The helper is a small free program in `backend/Code.gs` that runs in Anne's Google account. Once it is set up:

- The calendar hides times that are already booked, so nobody can double-book.
- A time is held for 15 minutes while a client pays.
- Each client gets a confirmation email with the date, time, video link, what to expect and a calendar invite. Anne gets a notification email too.
- Every booking is saved in a Google Sheet ("Radiance Coaching bookings") in Anne's Drive.
- The contact form also sends through it, so FormSubmit is no longer needed.

**Setup (about 15 minutes), signed in as info.radiancecoaching@gmail.com:**

1. Go to **script.google.com** and click **New project**. Name it "Radiance bookings".
2. Delete the sample code, then open `backend/Code.gs` from this project in any text editor, copy everything and paste it in. Click the save icon.
3. Near the top, replace `PASTE YOUR GOOGLE MEET OR ZOOM LINK HERE` with Anne's meeting link (keep the quotes). If Anne has a WhatsApp number, also fill in `WHATSAPP` (digits only, for example `254712345678`).
4. In the left menu choose **Project settings** (the gear) and tick **Show "appsscript.json" manifest file in editor**. Open `appsscript.json` and make sure `"timeZone"` is `"Africa/Nairobi"`.
5. Back in the editor, pick **setup** in the function list at the top and click **Run**. Google asks for permission: choose the account, click **Advanced**, then **Go to Radiance bookings (unsafe)**, then **Allow**. This is normal for your own scripts. Anne should receive a test email with a link to the bookings sheet.
6. Click **Deploy, New deployment**, choose the type **Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
7. In the GitHub repository, add a variable `VITE_BOOKING_API_URL` with that URL, then re-run the deploy (**Actions, Deploy to GitHub Pages, Run workflow**).

**Changing the script later:** after editing the code, click **Deploy, Manage deployments**, the pencil icon, **Version: New version**, **Deploy**. The address stays the same.

**Running the sheet:**

- *Cancel a booking:* change its **Status** to `cancelled` and that time becomes free again.
- *Block days off or holidays:* open the **Blocked** tab and add a row with a start and an end date and time.
- Statuses: `confirmed`, `hold` (waiting for payment, expires after 15 minutes), `needs-new-time` (a client paid but someone else booked that time first, so Anne should contact them), `released` and `expired` (ignore these).
- Hours and the meeting link live at the top of `Code.gs`. If you change Anne's hours, change `src/config/site.js` too so the website and the helper agree.

**Limits:** Gmail lets a free account send about 100 emails a day, which is plenty for a coaching practice. Manual Paybill payments are still checked by hand.

### Google Calendar (reminders for Anne)

Every confirmed booking is added to Anne's own Google Calendar (the account the helper runs as), with a pop-up and an email reminder **one day before**. The event shows the client's name, email, phone, notes and the video link. If Anne changes a booking's **Status** in the sheet to `cancelled`, its calendar event is removed within 5 minutes.

- To change the reminder, edit `CALENDAR_REMINDER_MINUTES` at the top of `Code.gs` (1440 = one day, 60 = one hour).
- To switch calendar events off, set `CALENDAR_ENABLED: false`.
- After pasting an updated `Code.gs`, run `setup` once in the editor and allow the new Calendar permission, then **Deploy > Manage deployments > pencil > New version > Deploy**. `setup` also adds any already-confirmed future bookings to the calendar.
- To check it works without a real booking, choose **`testCalendar`** in the editor and click **Run**. A test event appears two days ahead with the one-day reminders. Delete it afterwards.
- Clients are not invited from the calendar. They receive a plain confirmation email with the time and video link, with no attachment.

### Webinar sign-ups

The poster section on the home page and the `/webinar/` page (name and email, then **Sign up**) use the same booking helper. When someone signs up they are emailed straight away with a thank-you, both dates and a **Join on Google Meet** button, and Anne gets a short notice. Every sign-up is saved in a **Webinar sign-ups** tab of the bookings sheet, one row per email address.

**To turn the confirmation emails on** (the page already works without this: until the helper is updated, each sign-up arrives in Anne's inbox as a normal message and she sends the link herself):

1. Open the helper at script.google.com, replace everything with the current `backend/Code.gs`, and save.
2. Near the top, in `CONFIG.WEBINAR`, set `MEETING_LINK` to the Google Meet link for the webinars. Creating a separate link for the webinars is recommended, because anyone who has a Meet link can ask to join that room at any time, and the default is the link used for one-to-one sessions.
3. **Deploy, Manage deployments**, the pencil icon, **Version: New version**, **Deploy**. The address stays the same.

**Dates.** The dates are written in two places that must match: `WEBINAR.sessions` in `src/config/site.js` and `CONFIG.WEBINAR.SESSIONS` in `Code.gs`. Sign-ups close by themselves when the last session has ended. To run a new series, change both lists (and the title, `datesText` and poster), then publish the site and deploy a new version of the helper.

**Protection.** The sign-up form has a hidden spam trap, the same person signing up again is not emailed more than once every few hours, and webinar emails pause when only 25 sends are left in Gmail's daily limit so booking confirmations always go out. As with booking confirmations, no calendar file is attached.

### WhatsApp

Set `VITE_WHATSAPP_NUMBER` to Anne's number (for example `0712 345 678`). A WhatsApp button then appears on the site, in the contact section and in the footer. Leave it blank to hide them.

### M-Pesa

Pick one:

- **Manual (no server).** Set `VITE_MPESA_TILL` or `VITE_MPESA_PAYBILL`. Visitors pay to the number, then enter the M-Pesa confirmation code. Anne checks each code against her M-Pesa statement before confirming.
- **Automatic phone prompt (needs a small server).** Set `VITE_API_BASE_URL` to a backend you host that calls Safaricom's Daraja API (this cannot be done safely from a website alone, because it needs secret keys). The site expects:
  - `POST {API}/mpesa/stk-push` with `{ phone: "2547XXXXXXXX", amount: 5000, reference }`, returning `{ checkoutRequestId }`
  - `GET {API}/mpesa/status/:checkoutRequestId`, returning `{ status: "pending" | "paid" | "failed", receipt?, message? }`

### Card and M-Pesa with Paystack (recommended)

Paystack takes cards and M-Pesa on its own secure page. The booking helper creates the payment, then asks Paystack whether the right amount arrived before it confirms the booking, so nobody can fake a payment. It needs the booking helper (above) to be set up first.

1. In your Paystack dashboard open **Settings > API Keys & Webhooks** and copy the **Secret key**. Start with the **test** key (`sk_test_...`) and switch to the live key (`sk_live_...`) when you are ready for real money. Never put the secret key on GitHub or in the website.
2. In the Apps Script project open **Project settings > Script properties > Add script property**. Name: `PAYSTACK_SECRET_KEY`. Value: the key.
3. In the editor choose `setup` and press **Run** once more. This adds a check every 5 minutes that confirms people who paid but closed the page.
4. **Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.** The web app address stays the same.
5. In GitHub open **Settings > Secrets and variables > Actions > Variables** and add `VITE_PAYSTACK` = `true` (and `VITE_BOOKING_API_URL` if it is not there yet). Run the deploy again from the **Actions** tab.
6. In the Paystack dashboard, under **Settings > API Keys & Webhooks**, you may set the **Callback URL** to your website address. The helper also sends this itself on every payment.

Prices are decided by the helper, not the page, so a visitor cannot change what they pay. If Paystack is switched on, the M-Pesa and Card choices both open Paystack; the manual Paybill option and the static card links are not used.

### Pay in US dollars

Checkout has a third choice next to **M-Pesa** and **Card**: **US dollars**. When the client chooses it and clicks **Pay in US dollars**, a small window opens on top of the booking. It asks for the **amount** (anything from US$1 to US$5,000, starting at the usual price), their name and their email (the receipt goes there). They click **Confirm and pay** and pay by card on Paystack. Their time is held while they pay, and the booking is confirmed as soon as Paystack says the money arrived.

The usual price is the shilling price divided by the rate, rounded up to the next cent. At 130, a KSh 5,000 session is US$38.47 and the 5-session package (KSh 23,750) is US$182.70. **The client can type any amount in the allowed range, and the booking is confirmed whatever they pay.** Anne's email shows what they chose next to the usual price, and adds a line saying "this is LESS than the usual price" when it is lower, so she can follow up. The helper checks the limits itself, and asks Paystack to confirm that exactly the chosen number of cents arrived.

1. **Paystack needs a USD account first.** In the Paystack dashboard go to **Settings > Accounts** and click **Add USD account**. Paystack asks for a USD bank account at a Kenyan bank and approves it within about a day. Until then Paystack refuses USD payments, and the window tells the client to pay in shillings or email Anne.
2. Paste the new `Code.gs` into Apps Script, set `MEETING_LINK` again, run `setup`, and deploy a **New version** (see "Bookings and confirmation emails").
3. In GitHub add the variable `VITE_PAY_USD` = `true` and run the deploy again. While it is not `true`, the US dollars choice is hidden.

**Limits and rate.** The smallest and largest amounts are written in two places that must match: `USD_MIN` and `USD_MAX` in `Code.gs`, and `USD_LIMITS` in `src/config/site.js`. The rate is `KES_PER_USD` in `Code.gs` and `USD_RATE` in `src/config/site.js`. It only sets the starting amount and the "usual price" in Anne's email, so check it now and then.

Paystack settles USD into the USD account. Without one, international cards are charged and settled in Kenyan shillings by the client's bank. In your bookings sheet the **Payment** column says "Paid online by card (Paystack, US$38.47)" and the **Charged (US cents)** column holds 3847.

### Card payment links

Card details are never typed into this site. Sign up with a provider that supports Kenya (for example Pesapal, Flutterwave or DPO) and either:

- set `VITE_CARD_CHECKOUT_URL` to a payment link for one KSh 5,000 session, and `VITE_CARD_CHECKOUT_URL_PACKAGE` to a second link for the 5-session package (KSh 23,750). A payment link has one fixed amount, so each price needs its own. If the package link is missing, card is simply not offered for packages. Or
- set `VITE_CARD_CHECKOUT_VIA_API=true` and implement `POST {API}/card/checkout` with `{ amount, reference, email, name }`, returning `{ url }`.

The visitor pays on the provider's page and comes back to confirm. Anne confirms the payment in the provider's dashboard.

### Previewing payments on a live site

Add `?demo=payments` to the page address (or set `VITE_DEMO_PAYMENTS=true`) to click through the simulated payment flow. Preview mode shows a clear notice, never moves money and never sends a booking to Anne. Leave it off on the public site so no visitor believes they have paid when they have not.

## Your own domain and HTTPS

The padlock (HTTPS) on `radiancecoaching.co.ke` is a certificate that GitHub creates by itself once your domain's DNS records are right. The website's code cannot create it. If visitors see "Your connection is not private", or **Settings > Pages > Enforce HTTPS** is greyed out, the DNS records are not right yet. To fix it:

1. In **GitHub > your repository > Settings > Pages**, type `radiancecoaching.co.ke` under **Custom domain** and click **Save**.
2. At your domain company (MyHost Africa) the DNS records for the main domain must be exactly these four **A** records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Add one **CNAME** record, `www`, pointing to `YOURGITHUBUSERNAME.github.io`.
3. **Delete every other A or AAAA record** for the main domain, such as the company's own hosting or parking address. One leftover record is enough to stop the certificate. If there is a CAA record, delete it or make sure it allows `letsencrypt.org`.
4. Wait for GitHub's message "DNS check successful" (it can take a few hours, sometimes up to a day), then tick **Enforce HTTPS**. The certificate follows within minutes to a few hours.
5. Test in a private window at `https://radiancecoaching.co.ke`.

You can see what the world sees at dnschecker.org: enter the domain, choose **A**, and you should see only the four GitHub addresses.

## Showing up on Google

Google shows a title, a short description and a small icon for your site, and it only updates them when it next visits. To refresh them faster:

1. Go to search.google.com/search-console and add your site as a **URL prefix** property, `https://radiancecoaching.co.ke/`. Google asks you to prove it is yours. The easiest way is the **HTML tag** option: paste the tag it gives you into `index.html` just under the line `<meta name="robots" ...>`, then deploy.
2. In Search Console open **Sitemaps** and add `sitemap.xml`.
3. Open **URL inspection**, paste `https://radiancecoaching.co.ke/` and click **Request indexing**.
4. To clear an old description, use Google's **Refresh Outdated Content** tool (search for it by that name), enter your address and submit it.

Updates usually appear within a few days, and can take a few weeks. Fix the HTTPS certificate first (see "Your own domain and HTTPS"), because Google prefers secure addresses. The title and description come from `<title>` and `<meta name="description">` in `index.html`.

## Things to know

- **Shared availability needs the booking helper.** Without `VITE_BOOKING_API_URL` the calendar shows Anne's weekly hours but cannot see bookings already made, so two people could request the same slot. With the helper set up (see above), taken times are hidden and held while someone pays.
- **Payments confirm differently by method.** M-Pesa with a backend is confirmed automatically. M-Pesa manual and static card links are confirmed by Anne. Paystack payments are confirmed automatically.
- **Fonts** (Newsreader and Figtree) load from Google Fonts. To host them yourself, install `@fontsource-variable/newsreader` and `@fontsource-variable/figtree` and import them in `src/main.jsx`.
- **Privacy policy and terms** are in `src/config/legal.js` and open at `/privacy/` and `/terms/` (old `#/privacy` and `#/terms` links redirect to them). They are plain-language drafts, not legal advice. Anne should read them, adjust anything that does not match how she works (for example the 24 hours' notice for changing a session), and consider checking with a lawyer. As a collector of personal data she may also need to register with Kenya's Office of the Data Protection Commissioner (odpc.go.ke).
- Prices are never shown in the page content. The session price (`SESSION_PRICE_KES` in `src/config/site.js`) appears only at checkout, after a service and time are chosen.

## Project structure

```
backend/        booking helper (Google Apps Script), see the README section above
src/
  config/       site details, content, payment modes, environment
  lib/          dates (East Africa Time), validation, dialog behaviour
  services/     booking delivery and payment calls
  booking/      booking window state
  components/
    sections/   page sections
    booking/    calendar, time slots, details, confirmation, payments/
    layout/     header, footer
    legal/      privacy policy and terms page
    webinar/    webinar sign-up page (/webinar/)
    ui/         button, container, notice
    art/        logo and illustrations
```
