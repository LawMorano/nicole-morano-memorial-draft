# EmailJS and remaining launch details

## Current setup

The ACH and wire buttons open `request.html` with the matching method selected. Visitors enter their email address and phone number, then click **Request Instructions**. The site sends the fixed EmailJS template to its dashboard-configured recipient. No recipient address is accepted from the form.

The EmailJS template **Memorial Fund — Instruction Request** (`template_memorial`) has been saved in the account. Its **To Email** was updated to `nicolemoranomemorial@gmail.com`. **Reply To** is `{{requester_email}}`. The public key is configured in `site-config.js`; no private key is needed or included.

The Gmail sending service `service_h3ztzq3` is connected and `emailjs.enabled` is `true`. On December 17, 2026, a dashboard test using this service and template returned **200 OK**. The test was addressed to the owner's inbox, marked **ACH Bank Transfer — TEST ONLY**, and used a clearly labeled fictional phone number. Gmail also confirmed the test message is in the recipient’s inbox. The deployed website browser flow still needs a launch check.

## Testing and launch

1. Serve the site through HTTP/HTTPS and submit a request to the current test inbox to verify the deployed browser flow. Verify email, phone, method and Reply-To. An API acceptance does not prove inbox delivery.
2. Before public launch, change the template's fixed **To Email** to the confirmed Raymond James representative address, then verify delivery with an agreed test.
3. To temporarily disable requests, set `emailjs.enabled` to `false` in `site-config.js`.

The form uses the [official EmailJS send endpoint](https://www.emailjs.com/docs/rest-api/send/) with the service ID, template ID, public key and three template variables. It includes validation, a hidden spam field, duplicate-submit prevention during submission, a 20-second timeout, and retry/error states. These browser controls are usability measures, not server-enforced abuse prevention. Configure EmailJS domain restrictions for the final domain and consider its supported CAPTCHA protection before opening the public form.

## Email template backup

`emailjs-template.html` contains the reusable HTML body. Dashboard fields:

| Field | Value |
| --- | --- |
| Template ID | `template_memorial` |
| Subject | `Memorial Fund — {{transfer_method}} Instructions Request` |
| To Email | Your test inbox now; fixed representative address before launch |
| From Name | `Nicole Morano Memorial Fund` |
| From Email | Use Default Email Address |
| Reply To | `{{requester_email}}` |

Body variables: `transfer_method`, `requester_email`, `requester_phone`. Leave automatic replies, CC and BCC unset unless intentionally needed. The preset message asks the recipient to follow up with approved instructions; it does not automatically send banking information to visitors.

## Other values needed later

| Item | Location |
| --- | --- |
| GoFundMe campaign HTTPS URL | `site-config.js` → `gofundme` |
| Family contact email | `site-config.js` → `contactEmail` |
| Obituary HTTPS URL | `site-config.js` → `obituary` |
| Approved check payee | `site-config.js` → `checkPayee` |
| Check payee/address approval | Set `checkInstructionsApproved` true only after confirmation |
| Permanent website URL | Add `og:url` in `index.html`; use for printed QR code |
| Public social preview image URL | Add `og:image` and `og:image:alt` in `index.html` |

The supplied check address is already in `index.html` and stays hidden until approved. Images remain placeholders. No Google Forms integration remains.
