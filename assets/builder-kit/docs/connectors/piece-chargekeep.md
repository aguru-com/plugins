# ChargeKeep

Easy-to-use recurring and one-time payments software for Stripe & PayPal

```yaml
type: activepiece
with:
  piece: '@activepieces/piece-chargekeep'
```

Categories: COMMERCE, PAYMENT_PROCESSING. See [the connector list](README.md) for how authentication and limits work.

## Authentication

### `CUSTOM_AUTH`: Connection

> To get your ChargeKeep API key:
>
> 1. Sign in to https://crm.chargekeep.com (or https://beta.chargekeep.com) with an admin account.
> 2. Open the admin settings and find the API keys page.
> 3. Create a key and paste it below. Pick the Base URL of the site you signed in to.

| Field | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `base_url` | string | yes |  | Base URL. Select the base environment URL. One of `"https://crm.chargekeep.com"`, `"https://beta.chargekeep.com"`. |
| `api_key` | string | yes |  | Secret API Key. Enter the API Key. |

## Actions

### `addOrUpdateContact`

**Add or Update Contact.** Imports a contact (Lead, Client, or Partner) into the ChargeKeep/Sperse CRM, creating it or updating an existing record. When Match Existing is enabled it upserts by matching on email and full name (or the supplied Contact ID); otherwise it always creates a new record. Use to add or sync a person; requires at least one of First Name, Last Name, Company Name or an email. Repeating with the same identifying input upserts the same contact rather than duplicating. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `importType` | string | yes | `"Lead"` | Contact Type. One of `"Lead"`, `"Client"`, `"Partner"`. |
| `matchExisting` | string | no | `true` | Match Existing Contact. If "Yes", will try to find an existing record using Email and Full Name and update it. One of `true`, `false`. |
| `contactId` | number | no |  | Contact ID. ChargeKeep contact ID of an existing contact to update. Leave empty to match by email and name, or to create a new contact. |
| `fullName` | string | no |  | Full Name. The contact's full name. Used to fill First Name and Last Name when both are empty. |
| `namePrefix` | string | no |  | Prefix. The title used to address the contact. |
| `firstName` | string | no |  | First Name. Required if Last Name, Company Name and email fields are empty. |
| `middleName` | string | no |  | Middle Name. The contact's middle name. |
| `lastName` | string | no |  | Last Name. Required if First Name, Company Name and email fields are empty. |
| `nickName` | string | no |  | Nick Name. The contact's nick name. |
| `nameSuffix` | string | no |  | Suffix. Additional information about the contact e.g PhD. |
| `gender` | string | no |  | Gender. One of `"Male"`, `"Female"`. |
| `dob` | string | no |  | Date of Birth. Valid date format YYYY-MM-DD or MM-DD-YYYY. |
| `bankCode` | string | no |  | Bank Code. The contact's 4-letter personality code. |
| `ssn` | string | no |  | SSN. The contact's social security number. |
| `companyName` | string | no |  | Company Name. Name of the contact's company. Required if First Name, Last Name and email fields are empty. |
| `jobTitle` | string | no |  | Job Title. The contact's job title. |
| `industry` | string | no |  | Industry. The company's industry. |
| `workEmail1` | string | no |  | Work Email. The contact's work email. |
| `email1` | string | no |  | Personal Email. The contact's personal email. |
| `email2` | string | no |  | Other email. The contact's additional email. |
| `workPhone1` | string | no |  | Work Phone. The contact's work/primary phone number. |
| `homePhone` | string | no |  | Home Phone. The contact's home phone number. |
| `mobilePhone` | string | no |  | Mobile Phone. The contact's mobile phone number. |
| `webSiteUrl` | string | no |  | Website. The contact's company website URL. |
| `linkedInUrl` | string | no |  | LinkedIn. The contact's LinkedIn profile id. |
| `photoUrl` | string | no |  | Photo URL. The contact's person photo URL. |
| `street` | string | no |  | Street. The contact's full street address (can include apartment or unit number). |
| `addressLine2` | string | no |  | Address 2. |
| `city` | string | no |  | City. The contact's city of residence. |
| `stateName` | string | no |  | State Name. The contact's state of residence. |
| `stateId` | string | no |  | State Code. The contact's state code. |
| `zip` | string | no |  | Zip Code. The contact's zip/postal code. |
| `countryName` | string | no |  | Country Name. The contact's country of residence. |
| `countryId` | string | no |  | Country Code. The contact's country code. |
| `experience` | string | no |  | Content. The contact's professional experience. |
| `profileSummary` | string | no |  | Profile Summary. The contact's profile summary. |
| `notes` | string | no |  | notes. Additional notes about the contact. |
| `followUpDate` | string | no |  | Follow Up Date. Valid date format YYYY-MM-DD HH:MM:SS. If date is defined then new Follow Up Task will be created for this contact. |
| `assignedUser` | string | no |  | Assigned User. Preferably, Sperse User Email should be passed as it is unique within Sperse account but User Name can be also passed. |
| `leadDealAmount` | number | no |  | Deal Amount. Estimated deal/opportunity amount. |
| `leadSource` | string | no |  | Source Code. The first known source the contact used to find your website. You can set this automatically and update manually later. |
| `channelId` | string | no |  | Channel Code. The channel/medium the contact used to find your website. |
| `affiliateCode` | string | no |  | Affiliate Code. The affiliate/referer partner through which the contact signed up. |
| `refererURL` | string | no |  | Referer URL. The webpage where the contact clicked a link that sent them to your website. |
| `entryUrl` | string | no |  | Entry URL. The first page of visit through which the contact visited your website. |

Output fields:

- `contactId`: Contact ID (number)
- `leadId`: Lead ID (number)
- `userId`: User ID (number)

### `addOrUpdateContact(extended)`

**Add or Update Contact (Extended).** Imports a contact into the ChargeKeep/Sperse CRM with the full field set (driving license, military/citizenship flags, company details, tracking/UTM data, custom fields, and up to three inline subscriptions), upserting by Contact ID, Contact XREF, or email/name match. Prefer this over the basic Add or Update Contact when you need those extra fields. Can also provision a portal user and send a welcome email when Create User / Send Welcome Email are enabled (that email is a one-time side effect); otherwise repeating with the same identifying input upserts the same contact. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `matchExisting` | string | no | `true` | Match Existing Contact. If "Yes", will try to find an existing record using Email and Full Name and update it. One of `true`, `false`. |
| `overrideLists` | string | no | `false` | Override Lists. If "Yes", will override lists of contact details in update mode instead of merging them - lists, tags, emails, phones, links, addresses, photos. One of `true`, `false`. |
| `ignoreInvalidValues` | string | no | `true` | Ignore Invalid Values. If "Yes", will save the record even if there are some validation errors. One of `true`, `false`. |
| `contactId` | number | no |  | Contact ID. ChargeKeep contact ID of an existing contact to update. Leave empty to match by XREF, email and name, or to create a new contact. |
| `contactXref` | string | no |  | Contact XREF. This is string external reference that can be passed during creation and then if sent again it will update the record. |
| `importType` | string | yes | `"Lead"` | Contact Type. One of `"Lead"`, `"Client"`, `"Partner"`. |
| `createUser` | string | no | `false` | Create User. If "Yes" then a portal user is created for the contact, using the personal email as user name. One of `true`, `false`. |
| `sendWelcomeEmail` | string | no | `false` | Send Welcome Email. If "Yes" then a welcome email is sent to the newly created user. Only applies when Create User is "Yes". One of `true`, `false`. |
| `userPassword` | string | no |  | User Password. If password is not passed then it will be automatically generated. |
| `namePrefix` | string | no |  | Prefix. The title used to address the contact. |
| `firstName` | string | no |  | First Name. Required if Last Name, Company Name and email fields are empty. |
| `middleName` | string | no |  | Middle Name. The contact's middle name. |
| `lastName` | string | no |  | Last Name. Required if First Name, Company Name and email fields are empty. |
| `nickName` | string | no |  | Nick Name. The contact's nick name. |
| `nameSuffix` | string | no |  | Suffix. Additional information about the contact e.g PhD. |
| `gender` | string | no |  | Gender. One of `"Male"`, `"Female"`. |
| `dob` | string | no |  | Date of Birth. Valid date format YYYY-MM-DD or MM-DD-YYYY. |
| `bankCode` | string | no |  | Bank Code. The contact's 4-letter personality code. |
| `ssn` | string | no |  | SSN. The contact's social security number. |
| `drivingLicense` | string | no |  | Driving License. |
| `drivingLicenseState` | string | no |  | Driving License State. |
| `isActiveMilitaryDuty` | string | no |  | Is Active Military Duty. Possible values are: Yes, No. If nothing is chosen that means "Unknown". One of `true`, `false`. |
| `isUSCitizen` | string | no |  | Is US Citizen. Possible values are: Yes, No. If nothing is chosen that means "Unknown". One of `true`, `false`. |
| `preferredToD` | string | no |  | Preferred Time of Day. Preferred Time of Day to contact with Client. One of `"Morning"`, `"Afternoon"`, `"Evening"`, `"Anytime"`. |
| `personAffiliateCode` | string | no |  | Person Affiliate Code. Affiliate Code is used for the current person detection as a source of new leads. Alphanumeric characters, underscore and hyphen are allowed. |
| `email1` | string | no |  | Personal Email. The contact's personal email. |
| `email2` | string | no |  | Alternative Personal email. The contact's alternative personal email. |
| `email3` | string | no |  | Other Personal email. The contact's additional email. |
| `workEmail1` | string | no |  | Work Email. The contact's work email. |
| `workEmail2` | string | no |  | Alternative Work Email. The contact's alternative work email. |
| `workEmail3` | string | no |  | Other Work Email. The contact's other work email. |
| `mobilePhone` | string | no |  | Mobile Phone. The contact's primary phone number. |
| `mobilePhoneExt` | string | no |  | Mobile Phone Ext. The contact's primary phone number extension. |
| `homePhone` | string | no |  | Home Phone. The contact's home phone number. |
| `homePhoneExt` | string | no |  | Home Phone Ext. The contact's home phone number extension. |
| `workPhone1` | string | no |  | Work Phone. The contact's work phone number. |
| `workPhone1Ext` | string | no |  | Work Phone Ext. The contact's work phone number extension. |
| `workPhone2` | string | no |  | Work Phone 2. The contact's alternative work phone number. |
| `workPhone2Ext` | string | no |  | Work Phone 2 Ext. The contact's alternative work phone number extension. |
| `home_street` | string | no |  | Home Street. The contact's full street address (can include apartment or unit number). |
| `home_addressLine2` | string | no |  | Address 2. |
| `home_city` | string | no |  | City. The contact's city of residence. |
| `home_stateName` | string | no |  | State Name. The contact's state of residence. |
| `home_stateId` | string | no |  | State Code. The contact's state code. |
| `home_zip` | string | no |  | ZIP Code. The contact's zip/postal code. |
| `home_countryName` | string | no |  | Country Name. The contact's country of residence. |
| `home_countryId` | string | no |  | Country Code. The contact's country code. |
| `work_street` | string | no |  | Work Street. The contact's work address. |
| `work_addressLine2` | string | no |  | Address 2. |
| `work_city` | string | no |  | City. The contact's work city. |
| `work_stateName` | string | no |  | State Name. The contact's work state. |
| `work_stateId` | string | no |  | State Code. The contact's work state code. |
| `work_zip` | string | no |  | ZIP Code. The contact's work zip code. |
| `work_countryName` | string | no |  | Country Name. The contact's work country. |
| `work_countryId` | string | no |  | Country Code. The contact's work country code. |
| `webSiteUrl` | string | no |  | Website. The contact's company website URL. |
| `linkedInUrl` | string | no |  | LinkedIn. The contact's LinkedIn profile id. |
| `photoUrl` | string | no |  | Photo URL. The contact's person photo URL. |
| `facebookUrl` | string | no |  | Facebook. The contact's Facebook profile id. |
| `instagramUrl` | string | no |  | Instagram. The contact's Instagram profile id. |
| `twitterUrl` | string | no |  | Twitter. The contact's Twitter profile id. |
| `googlePlusUrl` | string | no |  | Google Reviews. The contact's Google reviews. |
| `angelListUrl` | string | no |  | AngelList. The contact's AngelList profile id. |
| `zoomUrl` | string | no |  | Zoom. The contact's Zoom id. |
| `experience` | string | no |  | Content. The contact's professional experience. |
| `profileSummary` | string | no |  | Profile Summary. The contact's profile summary. |
| `notes` | string | no |  | Notes. Additional notes about the contact. |
| `followUpDate` | string | no |  | Follow Up Date. Valid date format YYYY-MM-DD HH:MM:SS. If date is defined then new Follow Up Task will be created for this contact. |
| `assignedUser` | string | no |  | Assigned User. Preferably, Sperse User Email should be passed as it is unique within Sperse account but User Name can be also passed. |
| `leadDealAmount` | number | no |  | Deal Amount. Estimated deal/opportunity amount. |
| `customField1` | string | no |  | Custom Field 1. Additional custom data for the contact record. |
| `customField2` | string | no |  | Custom Field 2. |
| `customField3` | string | no |  | Custom Field 3. |
| `customField4` | string | no |  | Custom Field 4. |
| `customField5` | string | no |  | Custom Field 5. |
| `companyName` | string | no |  | Company Name. Name of the contact's company (This field is mandatory if the First Name and Last Name fields are empty). |
| `organizationType` | string | no |  | Organization Type. One of `"LLP"`, `"LLC"`, `"Inc"`, `"LP"`, `"Partnership"`, `"Sole Proprietership"`, `"Trust"`, `"LLLP"`, `"Other"`. |
| `isEmployed` | string | no |  | Is Employed. Pass yes if the client is employed in this Organization. One of `true`, `false`. |
| `jobTitle` | string | no |  | Job Title. The contact's job title. |
| `employmentStartDate` | string | no |  | Employment Start Date. Valid date format YYYY-MM-DD or MM-DD-YYYY. |
| `employeeCount` | string | no |  | Employee Count. |
| `dateFounded` | string | no |  | Date Founded. Valid date format YYYY-MM-DD or MM-DD-YYYY. |
| `ein` | string | no |  | EIN. |
| `annualRevenue` | number | no |  | Annual Revenue. |
| `industry` | string | no |  | Industry. The company's industry. |
| `companyPhone` | string | no |  | Company Phone. |
| `companyPhoneExt` | string | no |  | Company Phone Extension. |
| `companyFaxNumber` | string | no |  | Company Fax Number. |
| `companyEmail` | string | no |  | Company Email. |
| `companyWebSiteUrl` | string | no |  | Company Website. |
| `companyFacebookUrl` | string | no |  | Company Facebook. |
| `companyLinkedInUrl` | string | no |  | Company LinkedIn. |
| `companyInstagramUrl` | string | no |  | Company Instagram. |
| `companyTwitterUrl` | string | no |  | Company Twitter. |
| `companyGooglePlusUrl` | string | no |  | Company Google Reviews. |
| `companyCrunchbaseUrl` | string | no |  | Company Crunchbase. |
| `companyBBBUrl` | string | no |  | Company BBB URL. |
| `companyZoomUrl` | string | no |  | Company Zoom. |
| `companyCalendlyUrl` | string | no |  | Company Calendly. |
| `companyLogoUrl` | string | no |  | Company Logo URL. |
| `companyAffiliateCode` | string | no |  | Company Affiliate Code. |
| `company_street` | string | no |  | Company Street. |
| `company_addressLine2` | string | no |  | Address 2. |
| `company_city` | string | no |  | City. |
| `company_stateName` | string | no |  | State Name. |
| `company_stateId` | string | no |  | State Code. |
| `company_zip` | string | no |  | Company Zip Code. |
| `company_countryName` | string | no |  | Company Country Name. |
| `company_countryId` | string | no |  | Company Country Code. |
| `leadSource` | string | no |  | Source Code. The first known source the contact used to find your website. You can set this automatically and update manually later. |
| `channelId` | string | no |  | Channel Code. The channel/medium the contact used to find your website. |
| `affiliateCode` | string | no |  | Affiliate Code. The affiliate/referer partner through which the contact signed up. |
| `campaignId` | string | no |  | Campaign ID. |
| `gclId` | string | no |  | Google Click ID. |
| `refererURL` | string | no |  | Referer URL. The webpage where the contact clicked a link that sent them to your website. |
| `applicantId` | string | no |  | Applicant ID. |
| `applicationId` | string | no |  | Application ID. |
| `ipAddress` | string | no |  | IP Address. |
| `userAgent` | string | no |  | User Agent. |
| `siteId` | string | no |  | Site ID. |
| `siteUrl` | string | no |  | Site URL. |
| `dateCreated` | string | no |  | Date Created. Valid date format YYYY-MM-DD HH:MM:SS. |
| `entryUrl` | string | no |  | Entry URL. The first page of visit through which the contact visited your website. |
| `leadStageName` | string | no |  | Lead Stage Name. Name of the lead pipeline stage to put the lead in. |
| `star` | string | no |  | Star. String Value. Supports the following items: Yellow, Blue, Green, Purple, Red. Other values will be skipped. |
| `rating` | string | no |  | Rating. This is the static array from 1 to 10. |
| `utmSource` | string | no |  | UTM Source. |
| `utmMedium` | string | no |  | UTM Medium. |
| `utmCampaign` | string | no |  | UTM Campaign. |
| `utmTerm` | string | no |  | UTM Term. |
| `utmContent` | string | no |  | UTM Content. |
| `utmKeyword` | string | no |  | UTM Keyword. |
| `utmAdGroup` | string | no |  | UTM AdGroup. |
| `utmName` | string | no |  | UTM Name. |
| `requestCustomField1` | string | no |  | Request Custom Field 1. |
| `requestCustomField2` | string | no |  | Request Custom Field 2. |
| `requestCustomField3` | string | no |  | Request Custom Field 3. |
| `requestCustomField4` | string | no |  | Request Custom Field 4. |
| `requestCustomField5` | string | no |  | Request Custom Field 5. |
| `sub1_productCode` | string | no |  | Product Code. Product Code from the Sperse CRM. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 1. |
| `sub1_paymentPeriodType` | string | no |  | Product Payment Period Type. The chosen Period Type has to be set for the Product on Sperse side. One of `"Monthly"`, `"Annual"`, `"LifeTime"`. |
| `sub1_systemType` | string | no |  | System Type. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 1. |
| `sub1_code` | string | no |  | Code. Code of subscription service from the Sperse CRM. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 1. |
| `sub1_name` | string | no |  | Name. |
| `sub1_level` | string | no |  | Level. Code of subscription service level from the Sperse CRM. |
| `sub1_startDate` | string | no |  | Start Date. Valid date format YYYY-MM-DD HH:MM:SS. |
| `sub1_endDate` | string | no |  | End Date. Valid date format YYYY-MM-DD HH:MM:SS. |
| `sub1_amount` | number | no |  | Amount. |
| `sub2_productCode` | string | no |  | Product Code. Product Code from the Sperse CRM. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 2. |
| `sub2_paymentPeriodType` | string | no |  | Product Payment Period Type. The chosen Period Type has to be set for the Product on Sperse side. One of `"Monthly"`, `"Annual"`, `"LifeTime"`. |
| `sub2_systemType` | string | no |  | System Type. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 2. |
| `sub2_code` | string | no |  | Code. Code of subscription service from the Sperse CRM. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 2. |
| `sub2_name` | string | no |  | Name. |
| `sub2_level` | string | no |  | Level. Code of subscription service level from the Sperse CRM. |
| `sub2_startDate` | string | no |  | Start Date. Valid date format YYYY-MM-DD HH:MM:SS. |
| `sub2_endDate` | string | no |  | End Date. Valid date format YYYY-MM-DD HH:MM:SS. |
| `sub2_amount` | number | no |  | Amount. |
| `sub3_productCode` | string | no |  | Product Code. Product Code from the Sperse CRM. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 3. |
| `sub3_paymentPeriodType` | string | no |  | Product Payment Period Type. The chosen Period Type has to be set for the Product on Sperse side. One of `"Monthly"`, `"Annual"`, `"LifeTime"`. |
| `sub3_systemType` | string | no |  | System Type. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 3. |
| `sub3_code` | string | no |  | Code. Code of subscription service from the Sperse CRM. Either Product Code and Payment Period Type or System Type and Code are required fields within Subscription 3. |
| `sub3_name` | string | no |  | Name. |
| `sub3_level` | string | no |  | Level. Code of subscription service level from the Sperse CRM. |
| `sub3_startDate` | string | no |  | Start Date. Valid date format YYYY-MM-DD HH:MM:SS. |
| `sub3_endDate` | string | no |  | End Date. Valid date format YYYY-MM-DD HH:MM:SS. |
| `sub3_amount` | number | no |  | Amount. |

Output fields:

- `contactId`: Contact ID (number)
- `leadId`: Lead ID (number)
- `userId`: User ID (number)

### `addOrUpdateSubscription`

**Add or Update Subscription.** Creates or replaces a product subscription for one contact in the ChargeKeep/Sperse CRM. Identify the contact by contactId (number) or contactXref (your external ID); give the productCode (SKU) of an existing subscription product and a paymentPeriodType that the product offers (Monthly, Annual, LifeTime, OneTime, Custom). Does not charge a card. Running it again for the same contact and product replaces that subscription (new subscription ID, start date reset) instead of adding a second one. Returns the contact ID and the resulting subscription. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | number | no |  | Contact ID. ChargeKeep contact ID. Required unless External Contact ID is set. |
| `productId` | number | no |  | Product ID. Optional. Product Code is used to find the product. |
| `contactXref` | string | no |  | External Contact ID. Your external reference (XREF) for the contact. Required unless Contact ID is set. |
| `productCode` | string | yes |  | Product Code. Product Code (SKU) of an existing subscription product. |
| `paymentPeriodType` | string | yes | `"Monthly"` | Payment Period Type. The chosen Period Type has to be set for the Product on the ChargeKeep side. One of `"Monthly"`, `"Annual"`, `"LifeTime"`, `"OneTime"`, `"Custom"`. |
| `hasRecurringBilling` | string | no | `false` | Is it Recurring Billing. One of `true`, `false`. |

Output fields:

- `contactId`: Contact ID (number)
- `productCode`: Product Code
- `paymentPeriodType`: Payment Period
- `subscription`: Subscription
- `subscription.subscriptionId`: Subscription ID (number)
- `subscription.productId`: Product ID (number)
- `subscription.productCode`: Product Code
- `subscription.productName`: Product
- `subscription.paymentPeriodType`: Payment Period
- `subscription.status`: Status
- `subscription.statusCode`: Status Code
- `subscription.startDate`: Start Date (datetime)
- `subscription.endDate`: End Date (datetime)
- `subscription.trialEndDate`: Trial End Date (datetime)
- `subscription.fee`: Fee (number)
- `subscription.currencyId`: Currency
- `subscription.cancellationDate`: Cancellation Date (datetime)
- `detailsError`: Details Error

### `createInvoice`

**Create Invoice.** Imports an invoice into the ChargeKeep/Sperse CRM for a contact (identified by Contact ID or External Contact ID), with billing/shipping addresses, a single line item, and an optional transaction record. Use to record or bill an invoice; requires an Invoice No., status, currency, due date, a description and a line quantity. A payment transaction is recorded only when Amount is set. Because the import is keyed on the Invoice No., reusing the same number updates that invoice rather than creating a duplicate; set Historical Data to true when recording a past (non-live) transaction. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | number | no |  | Contact ID. ChargeKeep contact ID. Required unless External Contact ID is set. |
| `contactXref` | string | no |  | External Contact ID. Your external reference (XREF) for the contact. Required unless Contact ID is set. |
| `status` | string | yes | `"Draft"` | Status. One of `"Draft"`, `"Final"`, `"Paid"`, `"Sent"`. |
| `invoiceNo` | string | yes |  | Invoice No.. Unique invoice number, e.g. INV-1001. Reusing a number updates that invoice. |
| `date` | ISO date-time string | no |  | Date of the Invoice. Defaults to now. Format: 2024-06-11T11:11:41Z. |
| `dueDate` | ISO date-time string | yes |  | Due Date of the Invoice. should be like this: 2024-06-11T11:11:41Z. |
| `currencyId` | string | yes | `"USD"` | Currency Id. One of `"USD"`, `"JPY"`, `"INR"`, `"EUR"`, `"GBP"`, `"AUD"`, `"CAD"`, `"CHF"`, `"CNY"`, `"SEK"`, `"NZD"`. |
| `grandTotal` | number | no |  | Grand Total. Defaults to the line total plus shipping and tax, minus discount. |
| `discountTotal` | number | no |  | Discount Total. |
| `shippingTotal` | number | no |  | Shipping Total. |
| `taxTotal` | number | no |  | Tax Total. |
| `bCompany` | string | no |  | Billing Company. |
| `bFirstName` | string | no |  | First Name. |
| `bLastName` | string | no |  | Last Name. |
| `bPhone` | string | no |  | Phone. |
| `bEmail` | string | no |  | Email. |
| `bCountryId` | string | no |  | Country Id. |
| `bStateId` | string | no |  | State Id. |
| `bStateName` | string | no |  | State Name. |
| `bCity` | string | no |  | City. |
| `bZip` | string | no |  | Zip. |
| `bAddress1` | string | no |  | Billing Address 1. |
| `bAddress2` | string | no |  | Billing Address 2. |
| `sCompany` | string | no |  | Shipping Company. |
| `sFirstName` | string | no |  | First Name. |
| `sLastName` | string | no |  | Last Name. |
| `sPhone` | string | no |  | Phone. |
| `sEmail` | string | no |  | Email. |
| `sCountryId` | string | no |  | Country Id. |
| `sStateId` | string | no |  | State Id. |
| `sStateName` | string | no |  | State Name. |
| `sCity` | string | no |  | City. |
| `sZip` | string | no |  | Zip. |
| `sAddress1` | string | no |  | Shipping Address 1. |
| `sAddress2` | string | no |  | Shipping Address 2. |
| `note` | string | no |  | Invoice Note. |
| `invoiceDescription` | string | yes |  | Invoice Description. |
| `quantity` | number | yes | `1` | Quantity. |
| `rate` | number | no |  | Rate. |
| `itemTotal` | number | no |  | Total Item Price. |
| `commissionableAmount` | number | no |  | Commissionable Amount. |
| `unitId` | string | no | `"Unit"` | Unit Id. One of `"Unit"`, `"Day"`, `"Month"`, `"Year"`, `"Hour"`, `"Kilogram"`, `"Zone"`, `"Package"`, `"Pound"`, `"Piece"`, `"Feet"`, `"Custom"`. |
| `productCode` | string | no |  | Product Code. Product Code. We will look up the product. |
| `itemDescription` | string | no |  | Description. |
| `sortOrder` | number | no |  | Sort Order. |
| `transactionDate` | ISO date-time string | no |  | Transaction Date. Date of the payment. Defaults to now. Only used when Amount is set. |
| `transactionDescription` | string | no |  | Transaction Description. |
| `amount` | number | no |  | Amount. Payment amount. Leave empty to create the invoice without recording a payment. |
| `gatewayName` | string | no |  | Gateway Name. |
| `gatewayTransactionId` | string | no |  | Gateway Transaction Id. |
| `historicalData` | string | no | `false` | Historical Data. Pass true if the payment is not an actual transaction (historical record). Only used when Amount is set. One of `true`, `false`. |

Output fields:

- `invoiceId`: Invoice ID (number)
- `number`: Invoice No.
- `status`: Status
- `orderNumber`: Order Number
- `contactName`: Contact
- `date`: Date (datetime)
- `dueDate`: Due Date (datetime)
- `currencyId`: Currency
- `grandTotal`: Grand Total (number)
- `discountTotal`: Discount Total (number)
- `shippingTotal`: Shipping Total (number)
- `taxTotal`: Tax Total (number)
- `description`: Description
- `note`: Note
- `lines`: Lines
- `lines[].id`: Line ID (number)
- `lines[].productId`: Product ID (number)
- `lines[].productCode`: Product Code
- `lines[].productName`: Product
- `lines[].description`: Description
- `lines[].quantity`: Quantity (number)
- `lines[].rate`: Rate (number)
- `lines[].total`: Total (number)
- `lines[].unitId`: Unit
- `detailsError`: Details Error

### `createProduct`

**Create Product.** Creates or updates a product in the ChargeKeep/Sperse CRM with one price option. Requires productType (General, Event, Subscription, Digital), name and SKU (code, the upsert key). General/Event/Digital products take price and unit (one-time price). Subscription products take the subscription fee and payment cycle (Monthly, Annual, LifeTime, OneTime, Custom), plus optional signup fee, cycles, trial days and grace period. Reusing the same SKU updates that product and replaces its price option. Returns the product with its price options. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `productType` | string | yes | `"General"` | Product Type. One of `"General"`, `"Event"`, `"Subscription"`, `"Digital"`. |
| `name` | string | yes |  | Product Name. |
| `code` | string | yes |  | SKU. Sku is the product code. |
| `description` | string | no |  | Description. |
| `descriptionHTML` | string | no |  | Description HTML. Javascript and media tags are not allowed. |
| `logoURL` | string | no |  | Logo Url. |
| `groupName` | string | no |  | Group Name. |
| `price` | number | no |  | Price. One-time price. Required for General, Digital and Event products. |
| `currencyId` | string | no | `"USD"` | Currency Id. One of `"USD"`, `"JPY"`, `"INR"`, `"EUR"`, `"GBP"`, `"AUD"`, `"CAD"`, `"CHF"`, `"CNY"`, `"SEK"`, `"NZD"`. |
| `unit` | string | no |  | Unit. Price unit for General, Digital and Event products. Defaults to Unit. One of `"Day"`, `"Feet"`, `"Hour"`, `"Kilogram"`, `"Pound"`, `"Month"`, `"Package"`, `"Piece"`, `"Unit"`, `"Year"`, `"Zone"`, `"Custom"`. |
| `frequency` | string | no |  | Payment Cycle. Payment cycle for Subscription products. Defaults to Monthly. One of `"Monthly"`, `"Annual"`, `"LifeTime"`, `"OneTime"`, `"Custom"`. |
| `fee` | number | no |  | Subscription fee. Fee per cycle. Required for Subscription products. |
| `cycles` | number | no |  | No of cycles. Number of billing cycles (Subscription products). Leave empty for no limit. |
| `signupFee` | number | no |  | Signup fee. One-time signup fee (Subscription products). |
| `customPeriodType` | string | no |  | Custom Period Type. Period type when the Payment Cycle is Custom. One of `"Days"`, `"Weeks"`, `"Months"`, `"Years"`. |
| `customPeriodCount` | number | no |  | Custom No of Period. Number of periods when the Payment Cycle is Custom or OneTime. |
| `trialDayCount` | number | no |  | Trial Days. Free trial length in days (Subscription products). |
| `gracePeriodDayCount` | number | no |  | Grace Period Count. Grace period in days after a missed payment (Subscription products). |

Output fields:

- `productId`: Product ID (number)
- `code`: SKU
- `name`: Name
- `type`: Type
- `description`: Description
- `currencyId`: Currency
- `isArchived`: Archived (boolean)
- `priceOptions`: Price Options
- `priceOptions[].id`: Price Option ID (number)
- `priceOptions[].type`: Type
- `priceOptions[].frequency`: Payment Cycle
- `priceOptions[].unit`: Unit
- `priceOptions[].fee`: Price (number)
- `priceOptions[].signupFee`: Signup Fee (number)
- `priceOptions[].cycles`: Cycles (number)
- `priceOptions[].trialDayCount`: Trial Days (number)
- `priceOptions[].customPeriodCount`: Custom Period Count (number)
- `priceOptions[].customPeriodType`: Custom Period Type
- `priceOptions[].gracePeriodDayCount`: Grace Period Days (number)
- `detailsError`: Details Error

### `getContactDetails`

**Get Contact Details.** Looks up and returns one contact record from the ChargeKeep/Sperse CRM: name parts, contact group, emails, phones, addresses, tags, lists, XREFs and custom fields. Pass at least one identifier: Contact ID, Contact Xref, Affiliate Code, User ID (portal user, not contact) or User Email. Use Search Contacts first when you only have a name. Read-only and safe to repeat. Needs authentication.

Kind: read, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | number | no |  | Contact Id. |
| `xref` | string | no |  | Contact Xref. |
| `affiliateCode` | string | no |  | Affiliate Code. |
| `userId` | number | no |  | User Id. Id of the logged in user (not contact id) |
| `userEmail` | string | no |  | User Email. Email of the logged in user. |

Output fields:

- `id`: Contact ID (number)
- `typeId`: Type Code
- `fullName`: Full Name
- `namePrefix`: Prefix
- `firstName`: First Name
- `middleName`: Middle Name
- `lastName`: Last Name
- `nameSuffix`: Suffix
- `nickName`: Nick Name
- `gender`: Gender
- `dob`: Date of Birth (date)
- `timeZone`: Time Zone
- `userId`: User ID (number)
- `contactDate`: Created (datetime)
- `primaryEmail`: Primary Email (email)
- `primaryPhone`: Primary Phone
- `emails`: Emails
- `emails[].id`: Email ID (number)
- `emails[].emailAddress`: Email (email)
- `emails[].usageTypeId`: Usage Type
- `emails[].isActive`: Active (boolean)
- `emails[].isConfirmed`: Confirmed (boolean)
- `phones`: Phones
- `phones[].id`: Phone ID (number)
- `phones[].phoneNumber`: Phone
- `phones[].phoneExtension`: Extension
- `phones[].usageTypeId`: Usage Type
- `phones[].isActive`: Active (boolean)
- `phones[].isConfirmed`: Confirmed (boolean)
- `addresses`: Addresses
- `addresses[].id`: Address ID (number)
- `addresses[].usageTypeId`: Usage Type
- `addresses[].streetAddress`: Street
- `addresses[].neighborhood`: Neighborhood
- `addresses[].city`: City
- `addresses[].stateId`: State Code
- `addresses[].stateName`: State
- `addresses[].zip`: Zip
- `addresses[].countryId`: Country Code
- `addresses[].countryName`: Country
- `addresses[].isActive`: Active (boolean)
- `tags`: Tags
- `lists`: Lists
- `contactXrefs`: XREFs
- `contactAffiliateCodes`: Affiliate Codes
- `affiliateContactId`: Affiliate Contact ID (number)
- `affiliateContactFullName`: Affiliate Contact
- `organization`: Organization
- `customField1`: Custom Field 1
- `customField2`: Custom Field 2
- `customField3`: Custom Field 3
- `customField4`: Custom Field 4
- `customField5`: Custom Field 5

### `upsert_contact`

**Create or Update Contact.** Creates or updates one contact in ChargeKeep/Sperse CRM (import). contactType is Lead (default), Client or Partner. To update a known contact pass contactId or contactXref; otherwise matchExisting (default true) matches on email and name, and a new contact is created when nothing matches. Needs at least one of firstName, lastName, companyName or email. Empty fields are not sent, so they never clear existing values. Does not create a portal user or send any email. Returns contactId and leadId. Needs authentication.

Kind: write, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactType` | string | no |  | Contact Type. Lead, Client or Partner. Defaults to Lead. |
| `contactId` | string | no |  | Contact ID. ID of an existing contact to update. |
| `contactXref` | string | no |  | Contact XREF. Your external ID for the contact; sending it again updates the same contact. |
| `matchExisting` | boolean | no | `true` | Match Existing. Match an existing contact by email and name. Defaults to true. |
| `firstName` | string | no |  | First Name. |
| `lastName` | string | no |  | Last Name. |
| `email` | string | no |  | Email. Personal email. |
| `workEmail` | string | no |  | Work Email. |
| `mobilePhone` | string | no |  | Mobile Phone. |
| `workPhone` | string | no |  | Work Phone. |
| `companyName` | string | no |  | Company Name. |
| `jobTitle` | string | no |  | Job Title. |
| `street` | string | no |  | Street. |
| `city` | string | no |  | City. |
| `stateId` | string | no |  | State Code. e.g. TX. |
| `zip` | string | no |  | Zip. |
| `countryId` | string | no |  | Country Code. ISO 3166-1 alpha-2, e.g. US. |
| `website` | string | no |  | Website. |
| `notes` | string | no |  | Notes. |
| `assignedUser` | string | no |  | Assigned User. Email of the ChargeKeep user to assign. |
| `leadSource` | string | no |  | Source Code. |
| `affiliateCode` | string | no |  | Affiliate Code. |
| `customFields` | JSON | no |  | Custom Fields. Object with keys customField1 to customField5. |

Output fields:

- `contactId`: Contact ID (number)
- `leadId`: Lead ID (number)
- `userId`: User ID (number)

### `create_invoice`

**Create or Update Invoice.** Creates or updates one invoice in ChargeKeep/Sperse CRM for a contact (contactId or contactXref). invoiceNumber is the upsert key: reusing it overwrites that invoice. status is Draft (default), Final, Sent or Paid; setting it does not email the customer. lines is a JSON array of {productCode?, description?, quantity, rate?, total?, unitId?}; total defaults to quantity x rate, unitId to Unit, and grandTotal to the line sum plus shipping and tax minus discount. A payment is recorded only when paymentAmount is given, so retrying with a payment can record it twice. Dates are ISO 8601; date defaults to now. Returns the saved invoice with its lines. Needs authentication.

Kind: write, not safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `contactId` | string | no |  | Contact ID. |
| `contactXref` | string | no |  | Contact XREF. |
| `invoiceNumber` | string | yes |  | Invoice Number. |
| `status` | string | no |  | Status. Draft, Final, Sent or Paid. Defaults to Draft. |
| `currencyId` | string | no |  | Currency. ISO 4217 code. Defaults to USD. |
| `date` | string | no |  | Invoice Date. ISO 8601. Defaults to now. |
| `dueDate` | string | yes |  | Due Date. ISO 8601. |
| `description` | string | yes |  | Description. |
| `note` | string | no |  | Note. |
| `lines` | JSON | yes |  | Lines. Array of {productCode, description, quantity, rate, total, unitId}. |
| `grandTotal` | number | no |  | Grand Total. Defaults to the sum of line totals plus shipping and tax, minus discount. |
| `discountTotal` | number | no |  | Discount Total. |
| `shippingTotal` | number | no |  | Shipping Total. |
| `taxTotal` | number | no |  | Tax Total. |
| `paymentAmount` | number | no |  | Payment Amount. Records a payment of this amount on the invoice. |
| `paymentDate` | string | no |  | Payment Date. ISO 8601. Defaults to now. |
| `paymentGatewayName` | string | no |  | Payment Gateway Name. |
| `paymentGatewayTransactionId` | string | no |  | Payment Gateway Transaction ID. |
| `historicalPayment` | string | no |  | Historical Payment. yes when the payment is a past record, not a live transaction. Defaults to no. One of `"yes"`, `"no"`. |

Output fields:

- `invoiceId`: Invoice ID (number)
- `number`: Invoice No.
- `status`: Status
- `orderNumber`: Order Number
- `contactName`: Contact
- `date`: Date (datetime)
- `dueDate`: Due Date (datetime)
- `currencyId`: Currency
- `grandTotal`: Grand Total (number)
- `discountTotal`: Discount Total (number)
- `shippingTotal`: Shipping Total (number)
- `taxTotal`: Tax Total (number)
- `description`: Description
- `note`: Note
- `lines`: Lines
- `lines[].id`: Line ID (number)
- `lines[].productId`: Product ID (number)
- `lines[].productCode`: Product Code
- `lines[].productName`: Product
- `lines[].description`: Description
- `lines[].quantity`: Quantity (number)
- `lines[].rate`: Rate (number)
- `lines[].total`: Total (number)
- `lines[].unitId`: Unit
- `detailsError`: Details Error

### `search_contacts`

**Search Contacts.** Searches ChargeKeep/Sperse CRM contacts by a phrase (name, email or phone fragment) and returns up to limit matches (default 20, max 100) with contactId, name, email and city. Not paginated: when mayHaveMore is true, use a more specific phrase. Use Get Contact Details with the contactId for the full record. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phrase` | string | yes |  | Search Phrase. |
| `limit` | number | no |  | Limit. Default 20, max 100. |

Output fields:

- `items`: Contacts
- `items[].contactId`: Contact ID (number)
- `items[].name`: Name
- `items[].email`: Email (email)
- `items[].userId`: User ID (number)
- `items[].city`: City
- `items[].stateName`: State
- `items[].country`: Country
- `count`: Count (number)
- `mayHaveMore`: May Have More (boolean)

### `list_products`

**Find Products.** Lists ChargeKeep/Sperse CRM products whose name or SKU matches an optional phrase, up to limit (default 20, max 100), with productId, SKU (code), type and payment options (priceOptionId, unit, price). Leave phrase empty to list products. Not paginated: when mayHaveMore is true, use a more specific phrase. Use the SKU as productCode in invoices and subscriptions. Read-only. Needs authentication.

Kind: search, safe to repeat.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `phrase` | string | no |  | Search Phrase. |
| `limit` | number | no |  | Limit. Default 20, max 100. |

Output fields:

- `items`: Products
- `items[].productId`: Product ID (number)
- `items[].code`: SKU
- `items[].name`: Name
- `items[].type`: Type
- `items[].description`: Description
- `items[].paymentOptions`: Payment Options
- `items[].paymentOptions[].priceOptionId`: Price Option ID (number)
- `items[].paymentOptions[].type`: Type
- `items[].paymentOptions[].unitId`: Unit ID
- `items[].paymentOptions[].unitName`: Unit
- `items[].paymentOptions[].price`: Price (number)
- `count`: Count (number)
- `mayHaveMore`: May Have More (boolean)

### `list_contact_groups`

**List Contact Groups.** Lists the contact groups configured in ChargeKeep/Sperse CRM as {id, name} pairs (e.g. C Client, P Partner, V Vendor). Read-only. Needs authentication.

Kind: search, safe to repeat.

No inputs.

Output fields:

- `items`: Contact Groups
- `items[].id`: Group Code
- `items[].name`: Name
- `count`: Count (number)

### `custom_api_call`

**Custom API Call.** Make a custom API call to a specific endpoint. Needs authentication.

Kind: write.

| Input | Type | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `url` | object | yes |  | . An object whose fields depend on other inputs; the product shows them. |
| `method` | string | yes | `"GET"` | Method. One of `"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, `"HEAD"`. |
| `headers` | object | no |  | Headers. Authorization headers are injected automatically from your connection. |
| `queryParams` | object | no |  | Query Parameters. Appended to the URL as ?key=value. |
| `body_type` | string | no | `"none"` | Body Type. A value the product loads from the provider, such as an id; write the value itself. |
| `body` | object | no |  | Body. An object whose fields depend on other inputs; the product shows them. |
| `response_is_binary` | boolean | no | `false` | Response is Binary. Enable for files like PDFs, images, etc. |
| `failsafe` | boolean | no |  | Return Error as Output. On a failed request, output the error instead of failing the step. |
| `timeout` | number | no |  | Timeout. Seconds to wait for a response. Empty: up to the flow limit (10 min). |
| `followRedirects` | boolean | no | `false` | Follow redirects. Follow 3xx redirects instead of returning them as the response. |
