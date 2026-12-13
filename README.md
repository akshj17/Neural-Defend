# NeuroCall | Round 3

**Start with CFOs of Indian wealth management firms.** Ask how often a call influences an urgent payment from the firm's own account. Disqualify firms where the call cannot change the decision or there is no approved way to access work audio.

## Violet website

Open index.html in a modern browser or serve the extracted directory as a static site. All fonts, audio, GSAP, ScrollTrigger and Three.js are local. See [GSAP licence](https://gsap.com/standard-license). WebGL renders the capsule reflections, with a CSS fallback. Recorded amplitudes in glass.js drive the animation. No microphone or API key is needed.

- Compare the unprotected payment with the protected callback. Replay the request with the simulated alert, seek through the sample, call the directory number and escalate.
- Explore the three incidents and Podonos test results on evidence.html. The 12.65-second marker is an illustrative cue chosen for the demo.
- Scroll to the calculator. Compare the vendor payment against the amount recovered. The ₹25 lakh example is fictional. Demo ROI assumes one extra payment stopped per year after recovery and the ₹2.10 lakh annual cost hypothesis from slide 8. It is not a measured return. Deployment opens the separate IT exercise at deployment.html.
- The pitch deck and backup video predate the new landing page and show the IT exercise.

## Deployment walkthrough

On deployment.html, select enrolled employees, review the devices, then choose Install via MDM. The app appears on the simulated handset while the work line stays disconnected. Connect the authorised team line separately. The dashboard tracks installations, one approved work stream and the test alert. Run the CFO call, pause payment, call back and escalate. Reset clears the run.

The handset uses Three.js 0.180.0 with a canvas fallback. The bundled browser build uses the MIT licence in assets/three-LICENSE. Both simulations share call-audio.js for playback, captions and risk cues. The IT workflow illustrates a proposed integration and operates entirely on fictional device records.

## Run the presentation

Extract the full folder. Open [pitch.html](pitch.html) in a browser, use the arrows, and click Play on slide 4. Slide 9 opens [the demo](index.html) in a new tab. Choose Deployment for the IT walkthrough below. The closing QR opens Neural Defend's product page. The [PDF](NeuroCall-Pitch.pdf) uses relative links that some PDF viewers block. Use the HTML deck for playback.

| Clock | Cue |
| --- | --- |
| 0:00–0:35 | Slides 1–3. Would you trust that voice with ₹25 lakh? Identify the CFO, treasury user and cost of a completed transfer. |
| 0:35–1:40 | Play the [65-second reel](assets/reel.mp4). |
| 1:40–3:00 | Slides 5–8. Explain the callback, price, first prospects, choice of sector and break-even assumption. |
| 3:00–3:30 | Slide 9. Select Treasury, deploy and connect the authorised line separately. Point out the unsupported personal dialler. |
| 3:30–4:15 | Open work call, answer, pause, call the directory number and escalate the denial. |
| 4:15–5:00 | Show the security record. Review the incident and download the pilot brief. Use the cost calculator for the illustrative payment comparison. |
| 5:00–6:00 | Slide 10. Ask for a 15-minute review with treasury and IT. Take questions. |

[Two-minute backup](NeuroCall-Walkthrough.mp4) uses annotated screen captures and two dialogue excerpts. The simulation runs in browser memory. Reset clears the case. No microphone, live model, device manager, payment system or lead database is connected.

## How to sell the pilot

- Start with Nuvama Wealth, 360 ONE and Anand Rathi Wealth. The other seven prospects are on slide 6. These are research targets. No meetings, incident rates or purchase intent are assumed.
- Send the reel with one question — “Would your team stop a ₹25 lakh payment if the CFO sounded genuine but the call triggered a warning?” Offer the simulator and a 15-minute review.
- Ask treasury for anonymised payment ranges, exception counts, recoveries and existing callback rules. Ask IT which work line they can authorise. Ask the CFO what would justify a paid trial.
- Track replies, reviews booked, technically eligible firms, pilots approved and paid conversions separately. The official demo link routes to Neural Defend. Sending leads back to this team would require a separate agreement.
- Test ₹15,000/month for up to 50 staff and ₹45,000/month for up to 200. Quote larger groups separately. Validate against willingness to pay and actual vendor, implementation and support costs.
- Example only. ₹25,00,000 annual transfer exposure after recovery × 25% assumed extra prevention − ₹1,80,000 software − ₹30,000 extra reviews = ₹4,15,000 net savings. Retain ₹12,000 in staff response cost even for a held transfer. Total annual cost is ₹25,12,000 without NeuroCall and ₹20,97,000 with it. Break-even is 8.4% extra prevention of transfer losses. At 100% assumed prevention, transfer loss is ₹0 and staff time plus fees remain ₹2,22,000. With no baseline incidents, the proposal costs ₹2,10,000. Include setup costs in the annual cost input for year one.
- Use [research](NeuroCall%20Executive%20Payment%20Fraud%20Research.pdf) and [prior working](NeuroCall-Round-2-Business-Case.pdf) for evidence. The nine alternatives on slide 7 are a proposed comparison. Confirm against the team's original shortlist. Benchmark performance cannot establish incremental loss prevention.

## Proposed 30-day Intune pilot

1. **Days 1–7 · IT and privacy.** Confirm test tenant access, supported Android Enterprise enrolment, approved app package and vendor integration documentation. Agree notice, consent, work-only scope, retention, incident access and a rollback owner. Start with two company test phones and a test group. Exclude personal phones.
2. **Days 8–14 · IT and vendor.** Add the approved managed app to Intune, assign it as required only to the pilot group and verify installation on each device. Keep installation and audio readiness separate. Connect a vendor-approved work calling app or telephony stream in a test environment. Keep credentials server-side. If no approved stream exists, stop at installation and report coverage unavailable.
3. **Days 15–23 · Treasury and security.** Use consented test calls with known outcomes. Include genuine urgency, synthetic speech, noise and disconnected audio. Compare identical exercises with and without warnings. Capture alert timing relative to approval, false alarms per genuine call, missed cases, callback completion and extra minutes. Retain minimal case metadata. Preserve ordinary dual approval and directory callbacks even on missed alerts.
4. **Days 24–30 · CFO decision.** Compare incremental catches and review cost against agreed thresholds. A small exercise tests usability and integration. It cannot establish annual fraud rates. Expand to corporate or banking treasury only after validating the economics and scope. To unwind, disconnect the feed, revoke pilot access, remove required assignments, uninstall the test app through the approved process and verify deletion under the agreed policy.

References for technical review include [NeuroCall](https://neuraldefend.com/platform/neurocall), [Intune assignments](https://learn.microsoft.com/en-us/mem/intune/apps/apps-deploy) and [Android audio input](https://developer.android.com/media/platform/sharing-audio-input).

## Calculator evidence and validation

Sources checked 13 December 2026. [Podonos’ November 2026 telephony benchmark](https://www.podonos.com/blog/audio-deepfake-detection-benchmark-telephony-leaderboards) reports Arcas 90M accuracy of 99.60%, a 0.4% false negative rate and a 0.4% false positive rate on 4,524 wideband clips. These are recorded-clip model tests, not measured NeuroCall financial prevention. They do not set the calculator’s prevention input.

[Neural Defend’s contact-centre guide](https://neuraldefend.com/insights/topics/voice-deepfake-detection-for-contact-centers) provides no live NeuroCall accuracy or financial-return figures and says that detection cannot fully prevent fraud. The ₹25 lakh payment, one annual baseline incident, 25% prevention, recovery, staff costs and fee tiers are editable examples. Use customer records, a vendor quote and pilot outcomes for a customer-specific estimate. Keep response time in both paths; the extra review budget is additional to that time.

Run the arithmetic checks with `node --test tests/business-model.test.cjs`. They cover default totals, response costs after a held transfer, zero and full assumed prevention, no incidents, full recovery, zero fees and fractional incident rates. Open index.html to check the existing calculator layout and downloaded report.

## Release checklist

- Confirm media rights, benchmark wording and approval for public distribution. Publish this directory to the team's static host with index.html at the root. No build step or API keys. Keep assets and file names intact.
- Open the public site on a second phone in private browsing. Test audio, escalation, ROI and download. Open the public pitch.html and print all pages to PDF with backgrounds on, margins off and headers off. This gives the PDF public links. Verify slides 4 and 9 from another device.
- Verify the public repository has contributions from multiple actual teammates. Confirm the public Instagram post tags Neural Defend, upGrad School of Technology and upStart Labs. Submit the five links before the LMS deadline.
