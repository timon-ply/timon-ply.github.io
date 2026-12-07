---
layout: legal
title: "Privacy Policy for Exactake"
doc_id: exactake-privacy
doc_type: "Privacy Policy"
app_name: "Exactake"
language: "English"
language_code: en
language_order: 2
permalink: /exactake/privacy.en/
redirect_from:
  - /exactake/privacy.en.html
  - /exactake/privacy.en.md
---
# Privacy Policy for Exactake

Last updated: December 2026 · Version privacy-en-v2

## 1. In short

- Exactake works without an account. What you enter is stored by the app on your device. We do not see this data.
- Data leaves your device only when you use a feature for it: account and sync, coaching, report links, barcode lookup, recipe from a link, sharing to another app and – only if you agree – crash reports and usage measurement.
- We store health data in the cloud only with your explicit consent. You can withdraw it at any time.
- We show no ads and sell no data.

## 2. Controller and contact

Timon Polley, Gutenbergstraße 5, 51469 Bergisch Gladbach, Germany, email: dev@timonply.com

## 3. Data on your device

The app stores on your device what you enter or set up, for example:

- profile: sex, date of birth or age, height, goals;
- nutrition: diary, meals, recipes, water, supplements, nutrient targets and limits;
- body and progress: weight, body fat, circumferences, progress photos, meal photos;
- training and recovery: sessions, sets, tests, sleep, stress, soreness;
- life stage and health details, if you provide them: pregnancy, breastfeeding, cycle, smoking, medical supervision.

Much of this is health data. As long as it stays on your device, we do not process it: it does not reach us and we have no access. You can export, back up and delete it in the app under **Settings → Data & privacy**. Uninstalling the app deletes the data.

**Backup files and exports** you create contain your data unencrypted. You decide where you keep them and whom you send them to.

Android's automatic cloud backup does not include Exactake's data. To move to a new phone, use the app's backup or sync; a direct cable transfer from phone to phone can also include it.

## 4. Permissions

- **Camera:** scan barcodes, take photos · when you use the feature
- **Photo picker:** add photos from your gallery · you pick single photos; no access to the whole gallery
- **Notifications, exact alarms, start after reboot:** reminders and rest timer · when you turn on reminders
- **Calendar:** add planned meals and workouts as events · when you turn on the calendar feature
- **Health Connect:** see section 9 · when you connect
- **Internet:** features in sections 5 to 12 · only when you use these features

You can revoke any permission in the Android settings.

## 5. Account (optional, from age 16)

You can create an account for sync and coaching.

- **Data:** email address, password (only as a hash at our service provider), account ID, sign-in and verification times, technical connection data such as IP address.
- **Purpose:** provide the account, sign-in, email verification, password reset, abuse prevention.
- **Legal basis:** Art. 6(1)(b) GDPR (contract of use).
- **Service provider:** Google Firebase Authentication (see section 13). This service runs in data centres in the USA. When you use the account, the Firebase software we use stores on your device on which days it was used. This information is sent to Google together with the software's version number so that Google can see which versions are in use. The information itself contains nothing that points to you.
- **Abuse protection:** when you sign in, the app uses Firebase App Check with Google Play Integrity to check that the request comes from a genuine Exactake app. A device token is sent to Google. Legal basis: Art. 6(1)(f) GDPR (protecting the service and your data); access to your device is strictly necessary for this (Section 25(2) no. 2 TDDDG).
- **Retention:** until you delete the account. Google then deletes the account data from its systems within 180 days at most; Google keeps logs with IP addresses for a few weeks.

## 6. Sync (optional, from age 16, only with consent)

When you turn on sync, we store a copy of the following data in the cloud so that it is the same on your devices:

- meal plans;
- workout routines;
- nutrition settings: diet type and your own rules, target mode and planning settings (including your health context for upper amounts), age in months, reference weight, training type and volume, cycle, smoking, medical supervision and – if provided – pregnancy (with week of pregnancy and pre-pregnancy weight), breastfeeding (with pattern) and months after birth.

- **Legal basis:** your explicit consent, Art. 9(2)(a) and Art. 6(1)(a) GDPR. Without consent the app uploads nothing. As proof we store in your account which consent text applies, your decision and the time, until you delete the account.
- **Withdrawal:** at any time under **Settings → Account & sync → Stop sync**. We then delete the cloud copy; the data on your device stays. Withdrawal applies to the future.
- **Location:** Google Cloud Firestore in Google data centres; for transfers to the USA see section 13.
- **Retention:** until withdrawal or account deletion.

## 7. Coaching (optional, from age 16, only with consent)

You can share data with a person who coaches you. For each share you choose which areas they see (for example profile basics, targets, diary, weight, training, water, supplements, well-being, messages, check-ins with answers, measurements and photos), for which period and for how long.

- **Legal basis:** your explicit consent per share, Art. 9(2)(a) and Art. 6(1)(a) GDPR.
- **Processing by us:** shares, check-ins, messages and photos pass through our server (Google Cloud Functions, Frankfurt region `europe-west3`) and are stored in Firestore and Cloud Storage (Frankfurt region `europe-west3`). Photos are resized before upload and location data is removed from the image metadata.
- **What your coach sends you** (comments, messages, target proposals, assigned plans and routines, check-in settings) is stored the same way for your connection. You can also share reports.
- **Your coach** sees only what you share and only while the share is active. Your coach is responsible for what they do with what they see.
- **Withdrawal:** at any time in the coaching view (pause, change, end). When a check-in share ends, we delete its photos. You can delete your own check-ins at any time.
- **Retention:** until the connection ends, until you delete entries, or until account deletion.

## 8. Report links (optional, from age 16)

You can share a progress report as a link. The app encrypts the report on your device (AES-256-GCM). The key is only in the link itself after the `#` and is never sent to us. We store only the encrypted report, its expiry date and a random, anonymous identifier. For this the app signs in anonymously to Firebase Authentication; Google processes a random account ID and your IP address, also in the USA.

- **Anyone with the link can read the report.** Share it only with people you trust.
- **Legal basis:** Art. 6(1)(b) GDPR; for health details in the report, your explicit consent when you create it, Art. 9(2)(a) GDPR.
- **Location:** Google Cloud Firestore, EU region (`eur3`), project `exactake-reports-20261105`.
- **Retention:** a link works for at most 7 days. We delete the encrypted report no later than 30 days after expiry. You can withdraw a link earlier in the app. Without any content, we keep the link identifier with the anonymous account ID so that no other content can ever appear at the same link address (Art. 6(1)(f) GDPR). Report links are not connected to your Exactake account; you manage them in the app on the device where you created them.

## 9. Health Connect (optional) {#health-connect}

When you connect Exactake to Health Connect:

- **Read:** steps, active calories and completed workouts for your activity overview.
- **Write (only if you turn it on):** the meals you ate, with calories and nutrients; workouts you completed in Exactake, with type, start, end and title, and calories only if you entered them yourself. If you change or delete a workout in Exactake, the app changes or deletes it in Health Connect too.

Exactake stores this data on your device; it is also included in backup files you create. Exactake does not send Health Connect data to our servers, AI services or analytics services and does not use it for advertising. Other apps can read what Exactake writes to Health Connect only with your own permission. You control access in Health Connect. What Exactake has already written to Health Connect stays there, even if you turn writing off or delete all data in Exactake. You can delete it in Health Connect.

## 10. Lookups at Open Food Facts and recipe websites

When you scan a barcode the app does not know, it queries the free database Open Food Facts (Open Food Facts, France) directly. Only the barcode and, for technical reasons, your IP address are transmitted. The request identifies the app by name and our contact address, not you. Open Food Facts' privacy policy applies to their processing (https://world.openfoodfacts.org/privacy).

The app reads barcodes with Google ML Kit on the device; the camera image does not leave the device for this. ML Kit may send technical usage and performance data to Google.

**Recipe from a link:** When you paste a recipe link, the app loads that page, and the recipe image if there is one, directly from the website. For technical reasons the website receives your IP address and the requested address. The app sends no cookies and no information about you. Exactake receives neither the link nor the content. The website's own privacy policy applies to its processing. The app stores the imported recipe on your device, with its source.

## 11. AI help through your own AI app

AI help creates a request that **you** hand over to an AI app of your choice (for example via the share menu or the clipboard). Exactake itself sends nothing to an AI service. The request contains body data only if you turn that on; photos are handed over without image metadata. What the AI app does with the request is governed by its terms and privacy policy. We do not store requests.

## 12. Crash reports and usage measurement (only with consent, from age 16)

Both are off until you turn each one on.

**Crash reports (Firebase Crashlytics):** when the app crashes, a report is sent with the error type, stack trace (program lines), device model, Android version, app version, language, free memory and storage, screen orientation, the names of the screens and event types just before the crash, and a random installation identifier. Error message texts are removed first; only known technical messages from the app framework remain, with numbers masked. Without consent a report stays on the device and is deleted; after a crash the app may ask you once whether to send that one report.

**Usage measurement (Google Analytics for Firebase):** the app sends which areas you open and which kinds of actions you take (for example "entry saved by barcode, 5 to 10 seconds"), with a random app instance identifier, device model, Android version and app version. Google derives a rough country and region from the IP address; according to Google, Google Analytics does not store the IP address. **Never sent:** what you eat, amounts, nutrients, targets, body data, health or life stage details, Health Connect data, AI request contents, names or email address. We do not link measurement to your account. The advertising ID is not collected and data is not used for advertising. If you turn on usage measurement only, Firebase also stores a random number on your device that is intended for crash reports. It is not transmitted as long as crash reports are turned off. It stays on the device until you choose "Delete all data" or uninstall the app.

- **Purpose:** find and fix errors; understand which features are used and where logging takes too long.
- **Legal basis:** your consent, Art. 6(1)(a) GDPR and Section 25(1) TDDDG.
- **Withdrawal:** at any time under **Settings → Data & privacy** with the switches "Measure usage" and "Send crash reports". Switching off resets the measurement data on the device and deletes unsent reports.
- **Retention:** usage events 2 months, crash reports 90 days.
- **Service provider:** Google (section 13), processing also in the USA.

## 13. Service providers and transfers to third countries

We use Google as a processor (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland; Google LLC, USA) under a contract pursuant to Art. 28 GDPR (the "Firebase Data Processing and Security Terms"). Google may process data in the USA. For transfers to the USA we rely on the European Commission's adequacy decision for the EU-US Data Privacy Framework (Art. 45 GDPR), under which Google is certified, and additionally on the EU Standard Contractual Clauses (Art. 46(2)(c) GDPR).

- **Firebase Authentication:** account; anonymous sign-in for report links (section 5, 8)
- **Firebase App Check / Play Integrity:** abuse protection (section 5)
- **Cloud Firestore:** sync, coaching, report links (section 6–8)
- **Cloud Functions, Cloud Storage:** coaching (section 7)
- **Firebase Hosting:** report link web page (section 8)
- **Firebase Crashlytics, Google Analytics for Firebase:** crash reports, usage measurement (section 12)

Other recipients are only those you choose yourself: your coach, people with your report link, the app you share something to, Health Connect, your calendar and the app "MarktPlan" by the same provider when you transfer a shopping list there. Open Food Facts receives the barcode when you look one up, and a recipe website receives the request for its page when you paste its link (section 10).

## 14. Children and teenagers

Exactake is meant for people aged 13 and over. Sync, coaching, report links, crash reports and usage measurement are available only from age 16, because they rely on consent and the law requires parental consent for younger people (Art. 8 GDPR). The account only serves these features and is therefore also available from 16. If you are under 16, all your data stays on your device. If you are under 18, please use the app with your parents' knowledge.

## 15. Your rights

You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21). You can withdraw consent at any time with effect for the future (Art. 7(3)).

- **In the app:** export (JSON data report), backup, delete data on the device, delete account.
- **By email** to dev@timonply.com: access to the data we hold, deletion without the app (see section 16). We reply within one month.
- **Complaints:** to a data protection supervisory authority, for example the one responsible for us: the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, Germany, https://www.ldi.nrw.de.

You are not obliged to provide data to us. Without an account and consent you cannot use sync, coaching and report links; everything else works.

**If you write to us**, we process your message and email address to reply and handle requests (Art. 6(1)(b), (c) GDPR) and delete them three years after completion.

We make no automated decisions with legal or similarly significant effects (Art. 22 GDPR). Calculating your nutrition targets is a calculation aid that you can change at any time.

## 16. Deleting your account and data

- **In the app:** Settings → Account & sync → Delete account. We delete your account, the cloud copy and coaching data with photos. You withdraw report links in the app; otherwise they expire (section 8). You delete the data on your device under Data & privacy.
- **Without the app:** https://timonply.com/exactake/deletion.en/ or email dev@timonply.com from the email address of your account.
- After deletion, Google removes the data from its systems within 180 days at most.

## 17. Security

Connections to our services use TLS. Security rules limit access to cloud data to your account; coaching data and photos cannot be reached by apps directly and pass only through our server, which checks every share. Report links are end-to-end encrypted. On your device, Android protects app data from other apps; protect your device with a screen lock.

## 18. Changes

We update this policy when the app changes. The current version is in the app and at https://timonply.com/exactake/privacy.en/. If the content of a consent changes, we ask you again.

## Related public paths

- Privacy Policy: [https://timonply.com/exactake/privacy.en/](https://timonply.com/exactake/privacy.en/)
- Terms of Service: [https://timonply.com/exactake/terms.en/](https://timonply.com/exactake/terms.en/)
- Accessibility Statement: [https://timonply.com/exactake/accessibility.en/](https://timonply.com/exactake/accessibility.en/)
- Deletion and Data Controls: [https://timonply.com/exactake/deletion.en/](https://timonply.com/exactake/deletion.en/)
- Legal Notice: [https://timonply.com/exactake/impressum.en/](https://timonply.com/exactake/impressum.en/)
- Support: [https://timonply.com/support.html](https://timonply.com/support.html)
