import { contactEmail } from '@/config/contact';

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  closingParagraphs?: string[];
}

export const legalConfig = {
  placeholders: {
    effectiveDate:
      process.env.NEXT_PUBLIC_POLICY_EFFECTIVE_DATE ||
      'November 22, 2026',
    lastUpdatedDate:
      process.env.NEXT_PUBLIC_POLICY_UPDATED_DATE ||
      'November 24, 2026',
    legalEntityName:
      process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME ||
      'TNVCore',
    registeredAddress:
      process.env.NEXT_PUBLIC_REGISTERED_ADDRESS ||
      'Chowdala, Gomastapur, Chapainawabganj, Bangladesh',
    privacyEmail: contactEmail,
    legalEmail: contactEmail,
    analyticsAndCookieTools:
      process.env.NEXT_PUBLIC_ANALYTICS_TOOLS ||
      'Essential session cookies and local language preference storage only; no non-essential third-party advertising cookies are currently used.',
    billingCurrency:
      process.env.NEXT_PUBLIC_BILLING_CURRENCY ||
      'BDT (Bangladeshi Taka) for domestic Bangladesh engagements and USD (United States Dollars) for international B2B engagements',
    paymentMethods:
      process.env.NEXT_PUBLIC_PAYMENT_METHODS ||
      'Authorized banking channels / SWIFT wire transfer, Upwork Escrow (for marketplace contracts), Payoneer, or approved local bank transfer and payment gateways as stated on the applicable invoice or Service Agreement.',
    invoicePaymentWindow:
      process.env.NEXT_PUBLIC_INVOICE_WINDOW ||
      'For custom B2B projects: 50% upfront kickoff milestone and 50% upon delivery. For domestic setup fees: 100% upon onboarding. For recurring monthly subscriptions and retainers: Net 7 calendar days from the invoice date unless otherwise agreed in writing.',
    latePaymentRule:
      process.env.NEXT_PUBLIC_LATE_PAYMENT_RULE ||
      'No late-payment penalty fee is currently charged. TNVCore may temporarily suspend workflow monitoring, API relays, or portal access for overdue invoices after providing written notice and a reasonable cure window.',
    cancellationNoticePeriod:
      process.env.NEXT_PUBLIC_CANCELLATION_NOTICE ||
      '15 calendar days before the next monthly billing date for monthly SaaS/automation subscriptions, and 30 calendar days before the next billing date for dedicated B2B retainers.',
    refundPolicyTerms:
      process.env.NEXT_PUBLIC_REFUND_POLICY ||
      'For one-time custom projects, clients may request a full refund before development work begins. Once work has commenced, fees for completed milestones and non-refundable third-party API, SMS/WhatsApp gateway, or cloud costs are non-refundable. For monthly subscriptions and retainers, fees for the active billing period are non-refundable once that cycle starts, and cancellation takes effect at the end of the paid billing cycle. Any refund required by applicable law will be honored.',
    customDeliverableOwnership:
      process.env.NEXT_PUBLIC_DELIVERABLE_IP_TERMS ||
      'Upon full payment, the client owns the custom deliverables and bespoke configurations specifically created for and paid for under the applicable Service Agreement, to the extent permitted by law. TNVCore retains ownership of its core SaaS platforms (including the Healthcare Web Suite architecture), pre-existing tools, reusable code modules, AI prompt frameworks, templates, and general engineering know-how. Third-party software and open-source components remain subject to their respective licenses.',
    liabilityCapFormula:
      process.env.NEXT_PUBLIC_LIABILITY_CAP ||
      'To the maximum extent permitted by applicable law, TNVCore’s aggregate liability arising from a claim will not exceed the total fees paid or payable by the client to TNVCore for the specific services giving rise to the claim during the three (3) months immediately preceding the event giving rise to the claim. This limitation does not apply where liability cannot lawfully be limited or excluded.',
    governingLaw:
      process.env.NEXT_PUBLIC_GOVERNING_LAW ||
      'The laws of Bangladesh, subject to any mandatory consumer or data-protection laws that apply.',
    venueAndJurisdiction:
      process.env.NEXT_PUBLIC_JURISDICTION_VENUE ||
      'The competent courts of Bangladesh, subject to applicable law and any mandatory jurisdictional requirements.',
    disputeResolutionProcedure:
      process.env.NEXT_PUBLIC_DISPUTE_PROCEDURE ||
      'The parties will first attempt to resolve any dispute through good-faith written negotiations for 30 calendar days. If unresolved, either party may pursue remedies before a competent court, subject to applicable law.',
  },
} as const;

export const privacyPolicySections: LegalSection[] = [
  {
    id: 'introduction-and-scope',
    number: '01',
    title: 'Introduction and Scope',
    paragraphs: [
      `This Privacy Policy explains how TNVCore (${legalConfig.placeholders.legalEntityName}, referred to as "TNVCore," "we," "us," or "our") collects, uses, processes, and safeguards information in connection with our website (www.tnvcore.com) and our software and operational services, including AI workflow automation, real-time KPI dashboards, the Healthcare Web Suite for hospitals, clinics, and diagnostic centers, custom enterprise web/SaaS portals, and managed virtual assistance.`,
      'This Privacy Policy applies to visitors to our website, prospective business and healthcare clients who submit inquiries or request demos, and authorized representatives of organizations that engage TNVCore.',
      'Where TNVCore processes personal or patient data strictly on behalf of a business, clinic, or diagnostic center using our software or connected workspaces, the client organization acts as the data controller and TNVCore acts as a service provider or data processor operating under the client’s instructions and applicable commercial agreement.',
    ],
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'We collect information reasonably necessary to communicate with prospective and active clients, configure and deliver AI automation and web software, administer billing, and maintain platform security.',
    ],
    bullets: [
      'Contact and Professional Identity Data: Name, work email address, phone/WhatsApp number, role, organization or clinic name, and location provided when you submit our inquiry form, request a demo, or correspond with us.',
      'Business, E-Commerce, and Clinical Workflow Requirements: Descriptions of your operational workflows, existing software tools (such as Excel, Google Sheets, POS, or CRM systems), and project scope details shared during discovery.',
      'Account and Communication Records: Emails, discovery notes, support tickets, and implementation feedback exchanged during onboarding or active engagements.',
      'Billing and Transaction Records: Invoicing details, billing contacts, payment status, subscription tier history, and tax or remittance records required for accounting and regulatory compliance.',
      'Technical and Website Usage Data: IP address, country-level geolocation headers (used solely to serve localized English or Bangla interface defaults), browser type, device characteristics, pages viewed, and timestamps collected when you browse our website.',
    ],
  },
  {
    id: 'client-data-and-connected-services',
    number: '03',
    title: 'Client Data and Connected Services',
    paragraphs: [
      'To deliver AI workflow automation, KPI dashboards, e-commerce order sync, and Healthcare Web Suite services, clients may authorize TNVCore to process records across connected platforms such as spreadsheets (Microsoft Excel and Google Sheets), CRM systems, POS tools, messaging channels (Facebook Page, WhatsApp Business, and email), courier APIs, and clinic databases ("Client Operational Data").',
      'TNVCore accesses and processes Client Operational Data solely to perform agreed services, execute configured automations, deliver requested reports, and troubleshoot technical exceptions.',
      'Client organizations—including clinics, diagnostic centers, and merchants—are responsible for ensuring they have lawful authority and required notices or consents from their patients or end-customers to process and transmit data through connected workflows.',
    ],
  },
  {
    id: 'healthcare-and-patient-data-governance',
    number: '04',
    title: 'Healthcare Web Suite & Patient Data Governance',
    paragraphs: [
      'When hospitals, private clinics, or diagnostic centers use TNVCore’s Healthcare Web Suite (for online serial booking, digital prescriptions, automated WhatsApp/email PDF lab report delivery, and clinic billing), we enforce dedicated technical and operational safeguards:',
    ],
    bullets: [
      'Patient Digital Consent: Workflows are structured to record patient consent prior to digital record processing and automated WhatsApp or email lab report dispatch.',
      'Role-Based Access Control (RBAC) & Audit Logging: Access to patient profiles, prescriptions, pathology reports, and billing ledgers is restricted by staff role, with full audit logs tracking record access and modifications.',
      'Encryption & Daily Encrypted Backups: Patient and clinical records are protected in transit using TLS 1.3 and at rest using AES-256 encryption, supported by daily encrypted backup and recovery routines.',
      'Registered Doctor Oversight: Digital prescriptions and pathology lab reports require verification and authorization by licensed, registered medical practitioners before release.',
      'Data Retention, Deletion & Incident Response: Patient and clinic records are governed by defined retention and deletion schedules and an internal incident response protocol. TNVCore does not claim third-party healthcare regulatory certifications unless explicitly stated in writing.',
    ],
  },
  {
    id: 'how-we-use-information',
    number: '05',
    title: 'How We Use Information',
    paragraphs: [
      'We use the information we collect for specific, legitimate business and operational purposes:',
    ],
    bullets: [
      'Service Delivery and Software Operation: Building, hosting, monitoring, and maintaining AI agents, automated data pipelines, KPI dashboards, custom web portals, and clinic management modules.',
      'Automated Notifications and Report Dispatch: Delivering scheduled KPI summaries, order/courier updates, and client-authorized PDF lab reports or invoices via email and WhatsApp/SMS gateways.',
      'Client Support and Quality Assurance: Responding to inquiries, resolving integration or OCR exceptions, and performing human-supervised quality checks.',
      'Billing and Financial Administration: Issuing quotes and invoices, verifying bank or escrow remittances, and maintaining statutory accounting records.',
      'Security and Abuse Prevention: Detecting unauthorized access, enforcing RBAC policies, and maintaining system availability.',
    ],
  },
  {
    id: 'ai-and-third-party-processors',
    number: '06',
    title: 'Hybrid AI Infrastructure and Third-Party Processors',
    paragraphs: [
      'TNVCore utilizes a hybrid Local + Cloud AI architecture alongside vetted third-party infrastructure providers. Depending on your selected service tier and workflow configuration, data may be processed by:',
    ],
    bullets: [
      'Dedicated Hybrid AI Infrastructure: TNVCore-managed local GPU workstations and private cloud servers used for routine Bangla, English, and Banglish natural language processing and document/lab OCR tasks.',
      'Third-Party LLM and AI API Providers: External AI model APIs (such as OpenAI or Anthropic) when configured as part of an agreed workflow.',
      'Messaging, WhatsApp & SMS Gateways: Authorized communication APIs used to send client-triggered order alerts, appointment confirmations, and PDF lab reports.',
      'Cloud Hosting, Backup & Payment Providers: Infrastructure hosts, AES-256 encrypted backup storage, and authorized banking or payment processors.',
    ],
    closingParagraphs: [
      'TNVCore minimizes data fields transmitted to external AI APIs and does not permit unauthorized resale of Client Operational Data.',
    ],
  },
  {
    id: 'confidentiality-and-data-minimization',
    number: '07',
    title: 'Confidentiality and Data Minimization',
    paragraphs: [
      'We apply strict access-control and data-minimization standards across all engineering and operational workflows:',
    ],
    bullets: [
      'Scoped Access: We request access only to the specific databases, spreadsheets, folders, or API scopes required to deliver your contracted solution.',
      'Role-Based Assignment: Access to production systems is restricted via multi-factor authentication (MFA) and RBAC to authorized engineers and assigned operational staff.',
      'Payload Minimization: Automated webhooks and AI prompts are configured to process only the specific fields required for classification, routing, or reporting.',
    ],
  },
  {
    id: 'data-sharing',
    number: '08',
    title: 'Data Sharing and Disclosure',
    paragraphs: [
      'TNVCore does not sell personal information, patient records, or Client Operational Data to data brokers or advertisers. We disclose information only in the following limited circumstances:',
    ],
    bullets: [
      'Authorized Subprocessors: With vetted cloud hosting, encrypted backup, WhatsApp/SMS gateway, AI API, and payment providers necessary to operate our services.',
      'Client-Directed Integrations: With the third-party platforms (such as your CRM, courier partner, accounting sheet, or messaging channel) that you instruct us to connect.',
      'Legal and Regulatory Compliance: When required by applicable law, court order, banking/remittance audit requirement, or valid governmental authority.',
      'Protection of Rights and Security: When reasonably necessary to enforce our Terms of Service, prevent fraud or security incidents, or protect the rights and safety of TNVCore, our clients, or the public.',
    ],
  },
  {
    id: 'data-retention-and-deletion',
    number: '09',
    title: 'Data Retention and Deletion',
    paragraphs: [
      'We retain personal information, inquiry logs, and operational records only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, maintain active subscriptions, satisfy tax, banking, and accounting obligations, and resolve disputes.',
      'Upon completion or termination of an engagement, clients may revoke TNVCore’s access credentials and request export or deletion of client-provided data and working files. We fulfill verified deletion requests within a reasonable timeframe, subject to mandatory legal or accounting retention rules and routine encrypted backup rotation cycles.',
    ],
  },
  {
    id: 'security',
    number: '10',
    title: 'Security Safeguards',
    paragraphs: [
      'TNVCore implements layered technical and organizational safeguards including TLS 1.3 encrypted transport, AES-256 encryption at rest, Multi-Factor Authentication (MFA), Role-Based Access Control (RBAC), audit logging, daily encrypted cloud backups, and documented incident response procedures.',
      'While we maintain rigorous security practices, no internet transmission or cloud environment can be guaranteed to be 100% immune from risk. Clients remain responsible for securing their own user accounts, passwords, and local devices.',
    ],
  },
  {
    id: 'cookies-and-analytics',
    number: '11',
    title: 'Cookies, Local Storage, and Geolocation',
    paragraphs: [
      'Our website uses lightweight local storage to remember your manual language preference (English or Bangla) and performs privacy-preserving country-level header detection on initial load so visitors from Bangladesh automatically see Bangla while international visitors see English.',
      `Current Analytics & Cookie Configuration: ${legalConfig.placeholders.analyticsAndCookieTools}.`,
      'You can clear or block browser storage and cookies at any time through your browser settings.',
    ],
  },
  {
    id: 'international-data-transfers',
    number: '12',
    title: 'International Operations and Data Transfers',
    paragraphs: [
      'TNVCore operates from Chowdala, Gomastapur, Chapainawabganj, Bangladesh, serving both domestic organizations in Bangladesh and international B2B clients across North America, Europe, and other regions.',
      'Depending on your location and selected cloud infrastructure, information may be processed in Bangladesh or in jurisdictions where our vetted cloud and AI infrastructure providers operate. Where required by applicable law, we implement appropriate contractual and technical safeguards for cross-border data transfers.',
    ],
  },
  {
    id: 'privacy-rights',
    number: '13',
    title: 'Your Privacy Rights',
    paragraphs: [
      'Subject to applicable law in your jurisdiction, you may request access to, correction of, export of, or deletion of your personal information held by TNVCore, or object to certain processing activities.',
    ],
    closingParagraphs: [
      'To submit a privacy request, contact us using the details in Section 16. If your request concerns patient or customer records managed on behalf of a clinic, merchant, or B2B client using TNVCore’s software, we will coordinate with or refer your request to that organization as the responsible data controller.',
    ],
  },
  {
    id: 'childrens-privacy',
    number: '14',
    title: 'Children’s Privacy',
    paragraphs: [
      'TNVCore’s website and commercial services are intended for businesses, healthcare providers, and adult professionals. We do not knowingly collect personal information directly from children under 18. Any pediatric patient records entered into the Healthcare Web Suite are managed exclusively by licensed healthcare providers under parental or guardian consent.',
    ],
  },
  {
    id: 'policy-updates',
    number: '15',
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy periodically to reflect new product capabilities, security enhancements, or legal requirements. Updates will be posted on this page with a revised "Last Updated" date.',
    ],
  },
  {
    id: 'contact-information',
    number: '16',
    title: 'Contact Information',
    paragraphs: [
      'For privacy inquiries, data-deletion requests, or security questions, please contact:',
      `Entity Name: ${legalConfig.placeholders.legalEntityName}`,
      `Privacy Contact Email: ${legalConfig.placeholders.privacyEmail}`,
      `Registered Office Address: ${legalConfig.placeholders.registeredAddress}`,
    ],
  },
];

export const termsOfServiceSections: LegalSection[] = [
  {
    id: 'acceptance-of-terms',
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      `These Terms of Service ("Terms") govern your access to and use of the TNVCore website (www.tnvcore.com) and any software, AI automation, healthcare management, dashboarding, or operational services provided by TNVCore (${legalConfig.placeholders.legalEntityName}, "TNVCore," "we," "us," or "our").`,
      'By accessing our website, submitting an inquiry, or subscribing to or purchasing our services on behalf of a business, clinic, or institution, you agree to these Terms and represent that you have authority to bind that organization ("Client" or "you").',
    ],
  },
  {
    id: 'services-provided',
    number: '02',
    title: 'Services Provided',
    paragraphs: [
      'TNVCore provides software engineering, AI automation, and managed operational solutions across three core pillars:',
    ],
    bullets: [
      'AI Workflow Automation & KPI Dashboards: 24/7 multilingual AI customer support and sales agents (Bangla, English, and Banglish across Facebook, WhatsApp, and web), e-commerce order/inventory/courier automation, B2B lead scoring and CRM pipelines, and automated data pipelines feeding real-time sales, cash flow, and P&L KPI dashboards.',
      'Healthcare Web Suite: Cloud-based hospital, clinic, and diagnostic center management software featuring online patient serial booking, digital patient profiles, digital prescription generation, automated pathology lab report PDF delivery via WhatsApp and email, and billing, doctor commission, and pharmacy stock accounting.',
      'Custom Enterprise Web Applications, SaaS & Managed Operations: Full-stack Next.js and Python web portals, custom ERPs with Role-Based Access Control (RBAC), payment gateway integrations, and human-supervised operational support.',
    ],
  },
  {
    id: 'service-agreements-and-scope',
    number: '03',
    title: 'Service Agreements and Scope',
    paragraphs: [
      'Packages and pricing displayed on our website (such as Starter AI, Growth Automation, Healthcare Web Suite, Custom B2B Automation Projects, and Managed B2B Retainers) outline standard tiers and starting configurations.',
      'Specific deliverables, user seats, monthly WhatsApp/SMS or AI usage quotas, custom integrations, turnaround times, and support terms for your engagement will be confirmed in a written proposal, quotation, invoice, or Statement of Work ("Service Agreement"). If a signed Service Agreement conflicts with these Terms, the Service Agreement controls for that engagement.',
    ],
  },
  {
    id: 'client-responsibilities',
    number: '04',
    title: 'Client Responsibilities',
    paragraphs: [
      'Successful implementation and ongoing operation require timely cooperation. The Client agrees to:',
    ],
    bullets: [
      'Provide accurate business, workflow, pricing, or clinical catalog data required to configure your AI agents, dashboards, or web portals.',
      'Maintain active accounts and valid licenses for third-party platforms (such as Meta/Facebook Business, WhatsApp Business API, courier partners, domain registrars, or external CRMs) connected to your workflows.',
      'Assign appropriate Role-Based Access Control (RBAC) permissions to your internal staff and safeguard administrative credentials.',
      'Ensure that all customer outreach, WhatsApp/SMS notifications, and data processing instructed by the Client comply with applicable laws, anti-spam rules, and platform policies.',
    ],
  },
  {
    id: 'ai-and-automation-limitations',
    number: '05',
    title: 'AI and Automation Limitations',
    paragraphs: [
      'Client acknowledges that AI language models, OCR extraction engines, and automated webhooks operate probabilistically and depend on input quality and upstream platform availability. While TNVCore implements validation rules, hybrid local/cloud fallbacks, and human-in-the-loop quality checks, AI outputs may occasionally require human review.',
      'Automated agents and scripts must not be relied upon as a substitute for qualified human judgment in high-risk legal, financial, compliance, or clinical decisions.',
    ],
  },
  {
    id: 'healthcare-software-disclaimer',
    number: '06',
    title: 'Healthcare Web Suite & Clinical Oversight Disclaimer',
    paragraphs: [
      'TNVCore’s Healthcare Web Suite is a clinical administration, workflow automation, and record-management software tool. TNVCore does not practice medicine, provide clinical diagnoses, or verify laboratory test accuracy.',
      'All medical prescriptions, pathology test interpretations, and clinical authorizations generated or dispatched through the platform must be reviewed and approved by licensed, registered doctors and qualified laboratory personnel employed or authorized by the Client clinic or diagnostic center. Client clinics are solely responsible for obtaining patient consent and complying with applicable healthcare and medical record regulations.',
    ],
  },
  {
    id: 'no-guaranteed-results',
    number: '07',
    title: 'No Guaranteed Commercial Outcomes',
    paragraphs: [
      'TNVCore commits to delivering all software and automation services with professional engineering care. However, unless expressly guaranteed in a signed Service Agreement, TNVCore does not warrant specific sales revenue, lead conversion rates, ad performance, or exact cost savings. Illustrative pipeline simulations and dashboard metrics on our website are for demonstration purposes only.',
    ],
  },
  {
    id: 'fees-and-payments',
    number: '08',
    title: 'Fees, Invoicing, and Payments',
    paragraphs: [
      'Client agrees to pay all setup fees, one-time project milestones, and recurring monthly subscription or retainer fees set forth in the applicable Service Agreement or invoice.',
    ],
    bullets: [
      `Billing Currencies & Payment Channels: ${legalConfig.placeholders.billingCurrency}. Payments are settled via ${legalConfig.placeholders.paymentMethods}`,
      `Payment Schedule: ${legalConfig.placeholders.invoicePaymentWindow}`,
      'Usage Bundles & Third-Party Charges: Base subscription tiers include the specific WhatsApp/SMS or AI usage allowances stated in your plan (for example, the Healthcare Web Suite monthly WhatsApp/SMS report bundle). Excess message volume, third-party SaaS subscriptions, or external API fees beyond agreed plan limits are billed at actual cost or covered directly by the Client.',
      'Taxes & Bank Charges: Quoted fees exclude applicable VAT, withholding taxes, or intermediary bank/FX fees unless explicitly stated in writing.',
      `Overdue Accounts: ${legalConfig.placeholders.latePaymentRule}`,
    ],
  },
  {
    id: 'subscriptions-renewals-and-cancellation',
    number: '09',
    title: 'Subscriptions, Renewals, and Cancellation',
    paragraphs: [
      'Monthly plans (including Starter AI, Growth Automation, Healthcare Web Suite subscriptions, and Managed B2B Retainers) renew automatically on a monthly cycle unless canceled in accordance with this section.',
    ],
    bullets: [
      `Cancellation Notice: Either party may cancel a recurring monthly plan by providing written notice at least ${legalConfig.placeholders.cancellationNoticePeriod}`,
      'Data Export Upon Cancellation: Prior to the effective termination date of a Healthcare Web Suite or custom SaaS subscription, the Client may request a structured export of its operational or patient records.',
      `Refund Policy: ${legalConfig.placeholders.refundPolicyTerms}`,
    ],
  },
  {
    id: 'changes-to-scope',
    number: '10',
    title: 'Changes to Scope and Out-of-Scope Work',
    paragraphs: [
      'Requests for new custom modules, additional third-party API or payment gateway integrations, major schema redesigns, or support volumes beyond your subscribed tier will be scoped separately and require written approval of a change order or revised quotation before execution.',
    ],
  },
  {
    id: 'third-party-platforms',
    number: '11',
    title: 'Third-Party Platforms and Dependencies',
    paragraphs: [
      'Many workflows integrate with third-party platforms—such as Meta (Facebook/WhatsApp), Google Workspace, courier APIs, cloud hosts, and LLM providers—that TNVCore does not control. TNVCore is not liable for outages, rate limits, pricing revisions, or breaking API changes introduced by third-party providers. Adapting existing automations to third-party API changes may require a scoped maintenance update.',
    ],
  },
  {
    id: 'confidentiality',
    number: '12',
    title: 'Confidentiality',
    paragraphs: [
      'Each party agrees to protect the other party’s non-public business, technical, financial, and customer or patient information ("Confidential Information") using at least the same degree of care it uses to protect its own confidential information, and never less than reasonable care.',
      'Confidential Information may be used solely to fulfill obligations under these Terms and the applicable Service Agreement, and may not be disclosed to unauthorized third parties except as required by law or court order.',
    ],
  },
  {
    id: 'client-data-and-intellectual-property',
    number: '13',
    title: 'Client Data and Intellectual Property',
    paragraphs: [
      'Client Data Ownership: Client retains full ownership of all Client Operational Data, patient records, brand assets, and business content entered into or processed by TNVCore systems.',
      `Deliverables & Platform IP: ${legalConfig.placeholders.customDeliverableOwnership}`,
    ],
  },
  {
    id: 'acceptable-use',
    number: '14',
    title: 'Acceptable Use',
    paragraphs: [
      'Client agrees not to use TNVCore’s software, AI agents, or messaging automations to:',
    ],
    bullets: [
      'Send unsolicited bulk spam or violate telecommunications, WhatsApp Business, or electronic marketing regulations.',
      'Upload, store, or process data without required legal authority or patient/customer consent.',
      'Attempt unauthorized access, vulnerability scanning, or disruption of TNVCore servers or third-party networks.',
      'Conduct fraudulent, deceptive, defamatory, or unlawful activities.',
    ],
  },
  {
    id: 'privacy-and-data-protection',
    number: '15',
    title: 'Privacy and Data Protection',
    paragraphs: [
      'Our collection, security, and processing of personal and operational data are governed by our Privacy Policy (/privacy-policy). Where required by law or enterprise procurement standards, the parties may execute a supplementary Data Processing Addendum (DPA) or Non-Disclosure Agreement (NDA).',
    ],
  },
  {
    id: 'suspension-and-termination',
    number: '16',
    title: 'Suspension and Termination',
    paragraphs: [
      'Either party may terminate a Service Agreement upon written notice if the other party commits a material breach that remains uncured for fourteen (14) days after written notice. TNVCore may also suspend access immediately if required to prevent a security breach, unlawful activity, or severe abuse of messaging/AI infrastructure, or following overdue invoice notice.',
      'Upon termination, Client remains responsible for all fees accrued through the effective date of termination.',
    ],
  },
  {
    id: 'disclaimers',
    number: '17',
    title: 'Disclaimers of Warranties',
    paragraphs: [
      'EXCEPT AS EXPRESSLY PROVIDED IN A WRITTEN SERVICE AGREEMENT AND TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE WEBSITE, HEALTHCARE WEB SUITE, AI AGENTS, AND ALL SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE." TNVCORE DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.',
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '18',
    title: 'Limitation of Liability',
    paragraphs: [
      'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, NEITHER PARTY WILL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS INTERRUPTION ARISING OUT OF THESE TERMS OR THE SERVICES.',
      `CUMULATIVE LIABILITY CAP: ${legalConfig.placeholders.liabilityCapFormula}`,
      'NOTHING IN THESE TERMS EXCLUDES OR LIMITS LIABILITY FOR FRAUD, WILLFUL MISCONDUCT, OR ANY LIABILITY THAT CANNOT LAWFULLY BE LIMITED UNDER APPLICABLE LAW.',
    ],
  },
  {
    id: 'indemnification',
    number: '19',
    title: 'Indemnification',
    paragraphs: [
      'To the extent permitted by applicable law, Client agrees to indemnify and hold harmless TNVCore and its personnel from third-party claims, damages, and reasonable legal costs arising out of: (a) Client Operational Data, patient records, or marketing lists provided by Client without proper legal consent; (b) Client’s breach of Section 4, Section 6, or Section 14; or (c) actions performed by TNVCore strictly in accordance with Client’s written instructions.',
    ],
  },
  {
    id: 'dispute-resolution-and-governing-law',
    number: '20',
    title: 'Dispute Resolution and Governing Law',
    paragraphs: [
      `Governing Law: ${legalConfig.placeholders.governingLaw}`,
      `Dispute Resolution Procedure: ${legalConfig.placeholders.disputeResolutionProcedure}`,
      `Venue and Jurisdiction: ${legalConfig.placeholders.venueAndJurisdiction}`,
    ],
  },
  {
    id: 'changes-to-terms',
    number: '21',
    title: 'Changes to These Terms',
    paragraphs: [
      'We may update these Terms of Service from time to time by posting the revised version on this page and updating the "Last Updated" date. Continued use of our website or services after the effective date of revised Terms constitutes acceptance of those updates.',
    ],
  },
  {
    id: 'contact-information',
    number: '22',
    title: 'Contact Information',
    paragraphs: [
      'For legal notices, contract inquiries, or questions regarding these Terms of Service, please contact:',
      `Entity Name: ${legalConfig.placeholders.legalEntityName}`,
      `Legal & Business Email: ${legalConfig.placeholders.legalEmail}`,
      `Registered Office Address: ${legalConfig.placeholders.registeredAddress}`,
    ],
  },
];

export const legalUiLabels = {
  en: {
    privacyBadge: 'Legal & Data Governance',
    privacyTitle: 'Privacy Policy',
    privacySubtitle:
      'How TNVCore collects, processes, and safeguards business, operational, and healthcare workflow data.',
    termsBadge: 'Commercial & Service Terms',
    termsTitle: 'Terms of Service',
    termsSubtitle:
      'Terms governing the use of TNVCore websites, AI automation systems, Healthcare Web Suite, and B2B services.',
    effectiveLabel: 'Effective Date:',
    updatedLabel: 'Last Updated:',
    tocTitle: 'Contents',
    backHome: '← Back to Home',
  },
  bn: {
    privacyBadge: 'আইনি ও ডেটা সুরক্ষা নীতিমালা',
    privacyTitle: 'প্রাইভেসি পলিসি (Privacy Policy)',
    privacySubtitle:
      'TNVCore কীভাবে আপনার প্রতিষ্ঠান, কাস্টমার এবং ক্লিনিক্যাল ওয়ার্কফ্লো ডেটা সংগ্রহ, প্রক্রিয়াকরণ ও সুরক্ষিত রাখে তার বিস্তারিত বিবরণ।',
    termsBadge: 'বাণিজ্যিক ও সেবা শর্তাবলি',
    termsTitle: 'টার্মস অব সার্ভিস (Terms of Service)',
    termsSubtitle:
      'TNVCore-এর ওয়েবসাইট, AI অটোমেশন সিস্টেম, হেলথকেয়ার ওয়েব স্যুট এবং B2B সফটওয়্যার সেবা ব্যবহারের শর্তাবলি।',
    effectiveLabel: 'কার্যকর তারিখ:',
    updatedLabel: 'সর্বশেষ হালনাগাদ:',
    tocTitle: 'সূচিপত্র',
    backHome: '← হোম পেজে ফিরে যান',
  },
} as const;

export const privacyPolicySectionsBn: LegalSection[] = [
  {
    id: 'introduction-and-scope',
    number: '০১',
    title: 'ভূমিকা ও আওতা (Introduction and Scope)',
    paragraphs: [
      'এই প্রাইভেসি পলিসিতে TNVCore (www.tnvcore.com) কীভাবে আমাদের ওয়েবসাইট এবং সফটওয়্যার ও অপারেশনাল সেবাসমূহের (AI ওয়ার্কফ্লো অটোমেশন, রিয়েল-টাইম KPI ড্যাশবোর্ড, হাসপাতাল ও ক্লিনিক ম্যানেজমেন্ট হেলথকেয়ার ওয়েব স্যুট, কাস্টম এন্টারপ্রাইজ SaaS এবং ম্যানেজড ভার্চুয়াল অ্যাসিস্ট্যান্স) ক্ষেত্রে তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখে তা ব্যাখ্যা করা হয়েছে।',
      'এই নীতিমালা আমাদের ওয়েবসাইট ভিজিটর, সম্ভাব্য ক্লায়েন্ট এবং TNVCore-এর সেবা গ্রহণকারী সকল ব্যবসা প্রতিষ্ঠান, ক্লিনিক ও ডায়াগনস্টিক সেন্টারের অনুমোদিত প্রতিনিধিদের ক্ষেত্রে প্রযোজ্য।',
      'যেসব ক্ষেত্রে কোনো ব্যবসা প্রতিষ্ঠান বা ক্লিনিকের নির্দেশনা অনুযায়ী TNVCore তাদের সিস্টেম বা ওয়ার্কস্পেসে ব্যক্তিগত বা রোগীর তথ্য প্রক্রিয়াকরণ করে, সেক্ষেত্রে সংশ্লিষ্ট প্রতিষ্ঠানটি "Data Controller" এবং TNVCore একটি "Data Processor / Service Provider" হিসেবে কাজ করে।',
    ],
  },
  {
    id: 'information-we-collect',
    number: '০২',
    title: 'আমরা যেসব তথ্য সংগ্রহ করি',
    paragraphs: [
      'ক্লায়েন্টদের সাথে যোগাযোগ, AI অটোমেশন ও ওয়েব সফটওয়্যার সেটআপ, বিলিং পরিচালনা এবং প্ল্যাটফর্মের নিরাপত্তা নিশ্চিত করতে আমরা প্রয়োজনীয় তথ্য সংগ্রহ করি:',
    ],
    bullets: [
      'পরিচয় ও যোগাযোগের তথ্য: ফর্ম পূরণ বা ডেমো অনুরোধের সময় প্রদানকৃত আপনার নাম, ইমেইল ঠিকানা, ফোন/হোয়াটসঅ্যাপ নম্বর, পদবি, প্রতিষ্ঠান বা ক্লিনিকের নাম ও ঠিকানা।',
      'ব্যবসায়িক ও ক্লিনিক্যাল ওয়ার্কফ্লো তথ্য: আপনার প্রতিষ্ঠানের কাজের ধরন, বিদ্যমান সফটওয়্যার (Excel, Google Sheets, POS বা CRM) এবং প্রজেক্টের চাহিদাসংক্রান্ত বিবরণ।',
      'যোগাযোগ ও সাপোর্ট রেকর্ড: অনবোর্ডিং বা সাপোর্ট চলাকালীন আদান-প্রদানকৃত ইমেইল, মিটিং নোট এবং টেকনিক্যাল ফিডব্যাক।',
      'বিলিং ও লেনদেনের তথ্য: ইনভয়েস তথ্য, পেমেন্ট স্ট্যাটাস, প্যাকেজ হিস্ট্রি এবং হিসাবরক্ষণের জন্য প্রয়োজনীয় ব্যাংক বা রেমিট্যান্স রেকর্ড।',
      'কারিগরি ও ওয়েবসাইট ব্যবহারের তথ্য: ব্রাউজারের ধরন, ডিভাইস তথ্য, ভিজিটকৃত পেজ এবং স্বয়ংক্রিয়ভাবে বাংলা বা ইংরেজি ইন্টারফেস দেখানোর জন্য দেশ-ভিত্তিক লোকেশন হেডার।',
    ],
  },
  {
    id: 'client-data-and-connected-services',
    number: '০৩',
    title: 'ক্লায়েন্ট ডেটা ও সংযুক্ত সার্ভিসসমূহ',
    paragraphs: [
      'AI ওয়ার্কফ্লো অটোমেশন, KPI ড্যাশবোর্ড, ই-কমার্স অর্ডার সিঙ্ক এবং হেলথকেয়ার ওয়েব স্যুট পরিচালনার জন্য ক্লায়েন্টের অনুমোদনে TNVCore বিভিন্ন প্ল্যাটফর্ম যেমন—Microsoft Excel, Google Sheets, CRM, POS, ফেসবুক পেজ, WhatsApp Business, কুরিয়ার API এবং ক্লিনিক ডাটাবেসের তথ্য প্রক্রিয়াকরণ করতে পারে।',
      'TNVCore শুধুমাত্র চুক্তিবদ্ধ সেবা প্রদান, অটোমেশন পরিচালনা এবং কারিগরি সমস্যা সমাধানের উদ্দেশ্যেই এই তথ্য ব্যবহার করে।',
      'সংশ্লিষ্ট প্রতিষ্ঠান বা ক্লিনিকগুলো নিশ্চিত করবে যে তাদের কাস্টমার বা রোগীদের তথ্য প্রক্রিয়াকরণ ও ডিজিটাল রিপোর্ট পাঠানোর জন্য প্রয়োজনীয় আইনি সম্মতি তাদের রয়েছে।',
    ],
  },
  {
    id: 'healthcare-and-patient-data-governance',
    number: '০৪',
    title: 'হেলথকেয়ার ওয়েব স্যুট ও রোগীর তথ্যের সুরক্ষা',
    paragraphs: [
      'হাসপাতাল, প্রাইভেট ক্লিনিক বা ডায়াগনস্টিক সেন্টারে TNVCore-এর হেলথকেয়ার ওয়েব স্যুট (অনলাইন সিরিয়াল, ডিজিটাল প্রেসক্রিপশন, হোয়াটসঅ্যাপ/ইমেইলে অটো PDF ল্যাব রিপোর্ট এবং বিলিং) ব্যবহারের ক্ষেত্রে নিচের নিরাপত্তামূলক ব্যবস্থাগুলো অনুসরণ করা হয়:',
    ],
    bullets: [
      'রোগীর ডিজিটাল সম্মতি (Patient Digital Consent): ডিজিটাল রেকর্ড সংরক্ষণ এবং হোয়াটসঅ্যাপ বা ইমেইলে ল্যাব রিপোর্ট পাঠানোর পূর্বে রোগীর সম্মতি গ্রহণের ব্যবস্থা রাখা হয়।',
      'রোল-বেজড অ্যাক্সেস কন্ট্রোল (RBAC) ও অডিট লগ: ডাক্তার, ল্যাব টেকনিশিয়ান ও রিসেপশন স্টাফদের জন্য আলাদা অ্যাক্সেস সীমা নির্ধারিত থাকে এবং প্রতিটি পরিবর্তনের অডিট লগ সংরক্ষিত হয়।',
      'এনক্রিপশন ও দৈনিক ব্যাকআপ: ডেটা আদান-প্রদানে TLS 1.3 এবং সংরক্ষণে AES-256 এনক্রিপশন ব্যবহার করা হয়, পাশাপাশি দৈনিক এনক্রিপ্টেড ক্লাউড ব্যাকআপ নেওয়া হয়।',
      'নিবন্ধিত চিকিৎসকের তত্ত্বাবধান: ডিজিটাল প্রেসক্রিপশন ও প্যাথলজি ল্যাব রিপোর্ট চূড়ান্তভাবে প্রকাশের পূর্বে সংশ্লিষ্ট প্রতিষ্ঠানের নিবন্ধিত চিকিৎসকের যাচাই ও অনুমোদন বাধ্যতামূলক।',
      'ডেটা রিটেনশন ও ইনসিডেন্ট রেসপন্স: নির্দিষ্ট ডেটা সংরক্ষণ ও মুছে ফেলার নীতিমালা এবং জরুরি ইনসিডেন্ট রেসপন্স প্রোটোকল অনুসরণ করা হয়। লিখিতভাবে উল্লেখ না থাকলে TNVCore কোনো অপ্রমাণিত তৃতীয় পক্ষের রেগুলেটরি সার্টিফিকেশন দাবি করে না।',
    ],
  },
  {
    id: 'how-we-use-information',
    number: '০৫',
    title: 'আমরা যেভাবে তথ্য ব্যবহার করি',
    paragraphs: [
      'সংগৃহীত তথ্যসমূহ শুধুমাত্র সুনির্দিষ্ট ও বৈধ ব্যবসায়িক প্রয়োজনে ব্যবহৃত হয়:',
    ],
    bullets: [
      'সেবা প্রদান ও সফটওয়্যার পরিচালনা: AI এজেন্ট, অটোমেটেড ডাটা পাইপলাইন, KPI ড্যাশবোর্ড, কাস্টম ওয়েব পোর্টাল এবং ক্লিনিক ম্যানেজমেন্ট মডিউল তৈরি ও রক্ষণাবেক্ষণ।',
      'স্বয়ংক্রিয় রিপোর্ট ও নোটিফিকেশন: নির্ধারিত KPI রিপোর্ট, অর্ডার/কুরিয়ার আপডেট এবং ক্লায়েন্ট-অনুমোদিত PDF ল্যাব রিপোর্ট বা ইনভয়েস পাঠানো।',
      'সাপোর্ট ও মান নিয়ন্ত্রণ: কারিগরি সহায়তা প্রদান, OCR বা ইন্টিগ্রেশন ত্রুটি সমাধান এবং হিউম্যান-সুপারভাইজড কোয়ালিটি যাচাই।',
      'বিলিং ও হিসাবরক্ষণ: কোটেশন ও ইনভয়েস ইস্যু, ব্যাংক বা এসক্রো পেমেন্ট যাচাই এবং আয়কর ও হিসাবরক্ষণ রেকর্ড সংরক্ষণ।',
      'নিরাপত্তা নিশ্চিতকরণ: অননুমোদিত অ্যাক্সেস প্রতিরোধ এবং সিস্টেমের নিরবচ্ছিন্ন কার্যকারিতা বজায় রাখা।',
    ],
  },
  {
    id: 'ai-and-third-party-processors',
    number: '০৬',
    title: 'হাইব্রিড AI অবকাঠামো ও তৃতীয় পক্ষের প্রসেসর',
    paragraphs: [
      'TNVCore লোকাল ও ক্লাউড হাইব্রিড AI আর্কিটেকচার এবং নির্ভরযোগ্য অবকাঠামো সেবাদাতাদের সমন্বয়ে কাজ করে:',
    ],
    bullets: [
      'হাইব্রিড AI অবকাঠামো: বাংলা, ইংরেজি ও Banglish ভাষা প্রসেসিং এবং ল্যাব রিপোর্ট/ইনভয়েস OCR-এর জন্য নিজস্ব লোকাল GPU ওয়ার্কস্টেশন ও প্রাইভেট ক্লাউড সার্ভার।',
      'তৃতীয় পক্ষের LLM ও AI API: চুক্তিবদ্ধ ওয়ার্কফ্লোর প্রয়োজনে OpenAI বা Anthropic-এর মতো অনুমোদিত AI API।',
      'WhatsApp, SMS ও ইমেইল গেটওয়ে: অর্ডার কনফার্মেশন, অ্যাপয়েন্টমেন্ট ও PDF ল্যাব রিপোর্ট পাঠানোর জন্য অনুমোদিত মেসেজিং গেটওয়ে।',
      'ক্লাউড হোস্টিং, ব্যাকআপ ও পেমেন্ট প্রসেসর: AES-256 এনক্রিপ্টেড ব্যাকআপ স্টোরেজ এবং অনুমোদিত ব্যাংকিং বা পেমেন্ট গেটওয়ে।',
    ],
    closingParagraphs: [
      'TNVCore বাহ্যিক AI API-তে কেবল প্রয়োজনীয় ন্যূনতম তথ্য পাঠায় এবং ক্লায়েন্টের কোনো ডেটা কখনোই বিক্রি বা বিজ্ঞাপনের কাজে ব্যবহার করে না।',
    ],
  },
  {
    id: 'confidentiality-and-data-minimization',
    number: '০৭',
    title: 'গোপনীয়তা ও ডেটা মিনিমাইজেশন',
    paragraphs: [
      'সকল ইঞ্জিনিয়ারিং ও অপারেশনাল কাজে আমরা কঠোর ডেটা মিনিমাইজেশন নীতি অনুসরণ করি:',
    ],
    bullets: [
      'সীমিত অ্যাক্সেস: চুক্তিবদ্ধ কাজ সম্পাদনের জন্য যতটুকু ডাটাবেস, শিট বা API অ্যাক্সেস প্রয়োজন, কেবল ততটুকুই অনুরোধ করা হয়।',
      'রোল-বেজড নিয়ন্ত্রণ: মাল্টি-ফ্যাক্টর অথেনটিকেশন (MFA) ও RBAC-এর মাধ্যমে কেবল দায়িত্বপ্রাপ্ত ইঞ্জিনিয়াররাই প্রোডাকশন সিস্টেমে অ্যাক্সেস পান।',
      'ন্যূনতম পেলোড: ওয়েবহুক ও AI প্রম্পটে শুধুমাত্র নির্দিষ্ট কাজের জন্য অপরিহার্য ডেটা ফিল্ডগুলোই প্রক্রিয়াকরণ করা হয়।',
    ],
  },
  {
    id: 'data-sharing',
    number: '০৮',
    title: 'তথ্য শেয়ারিং ও প্রকাশ',
    paragraphs: [
      'TNVCore কোনো ব্যক্তিগত তথ্য, রোগীর রেকর্ড বা ব্যবসায়িক ডেটা বিক্রি করে না। কেবল নিচের সীমিত ক্ষেত্রে তথ্য শেয়ার করা হতে পারে:',
    ],
    bullets: [
      'অনুমোদিত সাব-প্রসেসর: সেবা পরিচালনার জন্য প্রয়োজনীয় ক্লাউড হোস্টিং, এনক্রিপ্টেড ব্যাকআপ, WhatsApp/SMS গেটওয়ে এবং পেমেন্ট সেবাদাতাদের সাথে।',
      'ক্লায়েন্ট-নির্দেশিত ইন্টিগ্রেশন: আপনার নির্দেশনা অনুযায়ী সংযুক্ত CRM, কুরিয়ার পার্টনার বা অ্যাকাউন্টিং টুলের সাথে।',
      'আইনি বাধ্যবাধকতা: প্রযোজ্য আইন, আদালতের আদেশ বা সরকারি ও ব্যাংকিং অডিটের প্রয়োজনে।',
      'নিরাপত্তা সুরক্ষা: জালিয়াতি প্রতিরোধ বা সিস্টেমের নিরাপত্তা রক্ষার স্বার্থে।',
    ],
  },
  {
    id: 'data-retention-and-deletion',
    number: '০৯',
    title: 'তথ্য সংরক্ষণ ও মুছে ফেলা (Retention & Deletion)',
    paragraphs: [
      'সক্রিয় সেবা প্রদান, টেকনিক্যাল লগ রক্ষণাবেক্ষণ এবং প্রযোজ্য কর ও হিসাবরক্ষণ আইন পরিপালনের জন্য যতদিন প্রয়োজন, আমরা কেবল ততদিন তথ্য সংরক্ষণ করি।',
      'চুক্তি সমাপ্ত হলে ক্লায়েন্টরা তাদের সিস্টেমের অ্যাক্সেস প্রত্যাহার করতে পারবেন এবং আমাদের কাছে থাকা অস্থায়ী ফাইল বা ডেটা এক্সপোর্ট ও মুছে ফেলার অনুরোধ করতে পারবেন। আইনি বাধ্যবাধকতা সাপেক্ষে যুক্তিসঙ্গত সময়ের মধ্যে তা সম্পন্ন করা হবে।',
    ],
  },
  {
    id: 'security',
    number: '১০',
    title: 'নিরাপত্তা ব্যবস্থাসমূহ (Security Safeguards)',
    paragraphs: [
      'তথ্যের সুরক্ষায় TNVCore TLS 1.3 এনক্রিপ্টেড ট্রান্সপোর্ট, AES-256 স্টোরেজ এনক্রিপশন, MFA, RBAC অ্যাক্সেস কন্ট্রোল, অডিট লগ এবং দৈনিক এনক্রিপ্টেড ক্লাউড ব্যাকআপ ব্যবহার করে।',
      'তবে ইন্টারনেটে কোনো সিস্টেমই শতভাগ ঝুঁকিমুক্ত নয়; তাই ক্লায়েন্টদেরও নিজস্ব অ্যাকাউন্টে শক্তিশালী পাসওয়ার্ড ও অ্যাক্সেস নিয়ন্ত্রণ বজায় রাখার পরামর্শ দেওয়া হয়।',
    ],
  },
  {
    id: 'cookies-and-analytics',
    number: '১১',
    title: 'কুকিজ, লোকাল স্টোরেজ ও ভাষা নির্ধারণ',
    paragraphs: [
      'আমাদের ওয়েবসাইট আপনার নির্বাচিত ভাষা (বাংলা বা ইংরেজি) মনে রাখার জন্য ব্রাউজারের লোকাল স্টোরেজ ব্যবহার করে এবং প্রথম ভিজিটে দেশ-ভিত্তিক হেডার যাচাই করে বাংলাদেশি ভিজিটরদের জন্য স্বয়ংক্রিয়ভাবে বাংলা ও আন্তর্জাতিক ভিজিটরদের জন্য ইংরেজি প্রদর্শন করে।',
      'আপনি যেকোনো সময় আপনার ব্রাউজার সেটিংস থেকে কুকিজ বা লোকাল স্টোরেজ মুছে ফেলতে পারবেন।',
    ],
  },
  {
    id: 'international-data-transfers',
    number: '১২',
    title: 'আন্তর্জাতিক কার্যক্রম ও ডেটা ট্রান্সফার',
    paragraphs: [
      'TNVCore বাংলাদেশের চাঁপাইনবাবগঞ্জ জেলার গোমস্তাপুর উপজেলার চৌডালা থেকে পরিচালিত হয় এবং দেশীয় প্রতিষ্ঠানের পাশাপাশি আমেরিকা, ইউরোপ ও অন্যান্য দেশের B2B ক্লায়েন্টদের সেবা প্রদান করে।',
      'আপনার অবস্থান ও নির্বাচিত ক্লাউড অবকাঠামোর ওপর ভিত্তি করে বাংলাদেশ বা আন্তর্জাতিক ক্লাউড সার্ভার অবস্থিত এমন দেশে ডেটা প্রক্রিয়াকরণ হতে পারে, যেখানে প্রযোজ্য আইন অনুযায়ী নিরাপত্তা সুরক্ষা বজায় রাখা হয়।',
    ],
  },
  {
    id: 'privacy-rights',
    number: '১৩',
    title: 'আপনার গোপনীয়তার অধিকার',
    paragraphs: [
      'প্রযোজ্য আইন অনুযায়ী আপনি TNVCore-এর কাছে সংরক্ষিত আপনার ব্যক্তিগত তথ্য দেখার, সংশোধন করার, এক্সপোর্ট করার বা মুছে ফেলার অনুরোধ জানাতে পারেন।',
    ],
    closingParagraphs: [
      'যদি আপনার অনুরোধটি কোনো ক্লিনিক বা ব্যবসা প্রতিষ্ঠানের সিস্টেমে সংরক্ষিত কাস্টমার বা রোগীর রেকর্ডের সাথে সম্পর্কিত হয়, তবে আমরা সংশ্লিষ্ট প্রতিষ্ঠানকে (Data Controller) অবহিত করে প্রয়োজনীয় সহায়তা প্রদান করব।',
    ],
  },
  {
    id: 'childrens-privacy',
    number: '১৪',
    title: 'শিশুদের গোপনীয়তা (Children’s Privacy)',
    paragraphs: [
      'TNVCore-এর ওয়েবসাইট ও সেবা শুধুমাত্র ব্যবসা প্রতিষ্ঠান, স্বাস্থ্যসেবা কেন্দ্র এবং প্রাপ্তবয়স্ক পেশাজীবীদের জন্য। আমরা ১৮ বছরের কম বয়সী কারো কাছ থেকে সরাসরি ব্যক্তিগত তথ্য সংগ্রহ করি না। হেলথকেয়ার স্যুটে শিশু রোগীদের তথ্য শুধুমাত্র অনুমোদিত চিকিৎসক ও অভিভাবকের সম্মতিতে সংশ্লিষ্ট ক্লিনিক দ্বারা পরিচালিত হয়।',
    ],
  },
  {
    id: 'policy-updates',
    number: '১৫',
    title: 'প্রাইভেসি পলিসি পরিবর্তন',
    paragraphs: [
      'নতুন ফিচার, নিরাপত্তা উন্নয়ন বা আইনি প্রয়োজনে আমরা সময়ে সময়ে এই প্রাইভেসি পলিসি হালনাগাদ করতে পারি। পরিবর্তনের পর এই পেজের উপরে "সর্বশেষ হালনাগাদ" তারিখ আপডেট করা হবে।',
    ],
  },
  {
    id: 'contact-information',
    number: '১৬',
    title: 'যোগাযোগের ঠিকানা',
    paragraphs: [
      'প্রাইভেসি পলিসি বা ডেটা সুরক্ষাসংক্রান্ত যেকোনো প্রশ্ন বা অনুরোধের জন্য আমাদের সাথে যোগাযোগ করুন:',
      `প্রতিষ্ঠানের নাম: ${legalConfig.placeholders.legalEntityName}`,
      `ইমেইল: ${legalConfig.placeholders.privacyEmail}`,
      'অফিস ও স্থায়ী ঠিকানা: চৌডালা, গোমস্তাপুর, চাঁপাইনবাবগঞ্জ, বাংলাদেশ',
    ],
  },
];

export const termsOfServiceSectionsBn: LegalSection[] = [
  {
    id: 'acceptance-of-terms',
    number: '০১',
    title: 'শর্তাবলি গ্রহণ (Acceptance of Terms)',
    paragraphs: [
      'এই টার্মস অব সার্ভিস ("শর্তাবলি") TNVCore-এর ওয়েবসাইট (www.tnvcore.com) এবং আমাদের সকল সফটওয়্যার, AI অটোমেশন, হেলথকেয়ার ম্যানেজমেন্ট ও KPI ড্যাশবোর্ড সেবা ব্যবহারের নিয়মাবলি নির্ধারণ করে।',
      'আমাদের ওয়েবসাইট ব্যবহার, ইনকোয়ারি সাবমিট বা কোনো সেবা গ্রহণের মাধ্যমে আপনি আপনার প্রতিষ্ঠান বা ক্লিনিকের পক্ষ থেকে এই শর্তাবলিতে সম্মতি প্রদান করছেন।',
    ],
  },
  {
    id: 'services-provided',
    number: '০২',
    title: 'প্রদেয় সেবাসমূহ',
    paragraphs: [
      'TNVCore মূলত ৩টি প্রধান খাতে সফটওয়্যার ও অটোমেশন সেবা প্রদান করে:',
    ],
    bullets: [
      'AI ওয়ার্কফ্লো অটোমেশন ও KPI ড্যাশবোর্ড: বাংলা, ইংরেজি ও Banglish ভাষায় ২৪/৭ কাস্টমার সাপোর্ট ও সেলস এজেন্ট, ই-কমার্স অর্ডার-ইনভয়েস-কুরিয়ার অটোমেশন, B2B লিড স্কোরিং ও CRM পাইপলাইন এবং রিয়েল-টাইম বিক্রয় ও লাভ-ক্ষতির KPI ড্যাশবোর্ড।',
      'হেলথকেয়ার ওয়েব স্যুট (Healthcare Web Suite): হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টারের জন্য অনলাইন সিরিয়াল বুকিং, ডিজিটাল প্রেসক্রিপশন, হোয়াটসঅ্যাপ ও ইমেইলে অটো PDF ল্যাব রিপোর্ট ডেলিভারি এবং বিলিং, ডাক্তার কমিশন ও ফার্মেসি স্টক ম্যানেজমেন্ট।',
      'কাস্টম এন্টারপ্রাইজ ওয়েব, SaaS ও অপারেশনস: Next.js ও Python ভিত্তিক রোল-বেজড (RBAC) কাস্টম ERP, ওয়েব পোর্টাল, পেমেন্ট গেটওয়ে ইন্টিগ্রেশন এবং হিউম্যান-সুপারভাইজড অপারেশনাল সাপোর্ট।',
    ],
  },
  {
    id: 'service-agreements-and-scope',
    number: '০৩',
    title: 'চুক্তি ও কাজের পরিধি (Scope of Work)',
    paragraphs: [
      'ওয়েবসাইটে প্রদর্শিত প্যাকেজসমূহ (যেমন: Starter AI, Growth Automation, Healthcare Web Suite, Custom B2B Project এবং Managed B2B Retainer) স্ট্যান্ডার্ড ফিচার ও প্রারম্ভিক মূল্য কাঠামো নির্দেশ করে।',
      'প্রতিটি প্রজেক্টের সুনির্দিষ্ট ফিচার, ইউজার সংখ্যা, মাসিক WhatsApp/SMS কোটা, সময়সীমা এবং সাপোর্ট শর্তাবলি লিখিত কোটেশন, ইনভয়েস বা সার্ভিস অ্যাগ্রিমেন্টে নির্ধারিত হবে।',
    ],
  },
  {
    id: 'client-responsibilities',
    number: '০৪',
    title: 'ক্লায়েন্টের দায়িত্বসমূহ',
    paragraphs: [
      'সফলভাবে সিস্টেম বাস্তবায়ন ও পরিচালনার জন্য ক্লায়েন্ট নিচের বিষয়গুলো নিশ্চিত করবেন:',
    ],
    bullets: [
      'AI এজেন্ট, ড্যাশবোর্ড বা ক্লিনিক সফটওয়্যার সেটআপের জন্য সঠিক ও প্রয়োজনীয় ব্যবসায়িক বা ক্লিনিক্যাল তথ্য প্রদান করা।',
      'সংযুক্ত তৃতীয় পক্ষের অ্যাকাউন্ট (যেমন: ফেসবুক বিজনেস পেজ, WhatsApp Business API, কুরিয়ার অ্যাকাউন্ট বা ডোমেইন) সচল রাখা।',
      'নিজ প্রতিষ্ঠানের কর্মীদের জন্য সঠিক RBAC ইউজার পারমিশন নির্ধারণ ও পাসওয়ার্ডের নিরাপত্তা বজায় রাখা।',
      'গ্রাহক বা রোগীদের কাছে পাঠানো সকল মেসেজ ও ডেটা প্রক্রিয়াকরণে প্রযোজ্য আইন ও প্ল্যাটফর্ম নীতিমালা মেনে চলা।',
    ],
  },
  {
    id: 'ai-and-automation-limitations',
    number: '০৫',
    title: 'AI ও অটোমেশনের সীমাবদ্ধতা',
    paragraphs: [
      'কৃত্রিম বুদ্ধিমত্তা (AI) মডেল, OCR ইঞ্জিন এবং অটোমেটেড ওয়েবহুক ইনপুট ডেটার মান ও আপস্ট্রিম API-এর ওপর নির্ভরশীল। TNVCore ভ্যালিডেশন রুল ও হিউম্যান কোয়ালিটি চেক ব্যবহার করলেও জটিল বা সংবেদনশীল সিদ্ধান্তের ক্ষেত্রে মানুষের পর্যালোচনা অপরিহার্য।',
    ],
  },
  {
    id: 'healthcare-software-disclaimer',
    number: '০৬',
    title: 'হেলথকেয়ার ওয়েব স্যুট ও চিকিৎসক তত্ত্বাবধান সংক্রান্ত ডিসক্লেইমার',
    paragraphs: [
      'TNVCore-এর হেলথকেয়ার ওয়েব স্যুট একটি ক্লিনিক্যাল অ্যাডমিনিস্ট্রেশন ও রেকর্ড ম্যানেজমেন্ট সফটওয়্যার। TNVCore কোনো চিকিৎসা পরামর্শ বা রোগ নির্ণয় প্রদান করে না।',
      'সফটওয়্যারের মাধ্যমে তৈরি বা প্রেরিত সকল ডিজিটাল প্রেসক্রিপশন ও প্যাথলজি ল্যাব রিপোর্ট অবশ্যই সংশ্লিষ্ট হাসপাতাল বা ক্লিনিকের নিবন্ধিত চিকিৎসক ও অনুমোদিত ল্যাব বিশেষজ্ঞ দ্বারা যাচাই ও অনুমোদিত হতে হবে।',
    ],
  },
  {
    id: 'no-guaranteed-results',
    number: '০৭',
    title: 'বাণিজ্যিক ফলাফলের নিশ্চয়তা সংক্রান্ত নীতি',
    paragraphs: [
      'TNVCore সর্বোচ্চ পেশাদারিত্বের সাথে সফটওয়্যার ও অটোমেশন সেবা প্রদান করে। তবে লিখিত চুক্তিতে উল্লেখ না থাকলে নির্দিষ্ট বিক্রয় বৃদ্ধি বা আর্থিক মুনাফার কোনো গ্যারান্টি প্রদান করা হয় না। ওয়েবসাইটের সিমুলেশন ও চার্টগুলো শুধুমাত্র প্রদর্শনের উদ্দেশ্যে তৈরি।',
    ],
  },
  {
    id: 'fees-and-payments',
    number: '০৮',
    title: 'ফি, ইনভয়েস ও পেমেন্ট নিয়মাবলি',
    paragraphs: [
      'ক্লায়েন্ট চুক্তি বা ইনভয়েসে উল্লিখিত সেটআপ ফি, প্রজেক্ট ফি এবং মাসিক সাবস্ক্রিপশন ফি পরিশোধ করতে সম্মত থাকবেন:',
    ],
    bullets: [
      'মুদ্রা ও পেমেন্ট মাধ্যম: দেশীয় ক্লায়েন্টদের জন্য বাংলাদেশি টাকা (BDT ৳) এবং আন্তর্জাতিক B2B ক্লায়েন্টদের জন্য মার্কিন ডলার (USD $) প্রযোজ্য। অনুমোদিত ব্যাংকিং চ্যানেল/SWIFT, Upwork Escrow, Payoneer বা নির্ধারিত পেমেন্ট গেটওয়ের মাধ্যমে পেমেন্ট গ্রহণ করা হয়।',
      'পেমেন্ট সময়সূচি: দেশীয় প্যাকেজে অনবোর্ডিংয়ের সময় ১০০% সেটআপ ফি প্রদেয়। আন্তর্জাতিক কাস্টম প্রজেক্টে ৫০% শুরুতে এবং ৫০% ডেলিভারির পর প্রদেয়। মাসিক সাবস্ক্রিপশন ও রিটেনার ইনভয়েস ইস্যুর ৭ কার্যদিবসের মধ্যে পরিশোধযোগ্য।',
      'ব্যবহার কোটা ও তৃতীয় পক্ষের চার্জ: নির্ধারিত প্যাকেজের অন্তর্ভুক্ত WhatsApp/SMS বা API কোটার অতিরিক্ত ব্যবহার এবং বাহ্যিক সফটওয়্যার সাবস্ক্রিপশন খরচ ক্লায়েন্ট বহন করবেন।',
      'বকেয়া বিল: নির্ধারিত সময়ের মধ্যে বিল পরিশোধ না হলে লিখিত নোটিশ প্রদান সাপেক্ষে সাময়িকভাবে অটোমেশন বা পোর্টাল সেবা স্থগিত করা হতে পারে।',
    ],
  },
  {
    id: 'subscriptions-renewals-and-cancellation',
    number: '০৯',
    title: 'সাবস্ক্রিপশন নবায়ন ও বাতিলকরণ',
    paragraphs: [
      'মাসিক প্ল্যানসমূহ (Starter AI, Growth Automation, Healthcare Web Suite এবং Managed B2B Retainer) বাতিল না করা পর্যন্ত প্রতি মাসে স্বয়ংক্রিয়ভাবে নবায়ন হবে:',
    ],
    bullets: [
      'বাতিলের নোটিশ: মাসিক সাবস্ক্রিপশন বাতিল করতে চাইলে পরবর্তী বিলিং তারিখের অন্তত ১৫ দিন পূর্বে (এবং ডেডিকেটেড B2B রিটেনারের ক্ষেত্রে ৩০ দিন পূর্বে) লিখিতভাবে জানাতে হবে।',
      'ডেটা এক্সপোর্ট: সাবস্ক্রিপশন সমাপ্তির পূর্বে ক্লায়েন্ট তার প্রতিষ্ঠানের বা ক্লিনিকের ডেটা এক্সপোর্ট করে নেওয়ার সুযোগ পাবেন।',
      'রিফান্ড নীতি: কাস্টম প্রজেক্টের কাজ শুরু হওয়ার পূর্বে সম্পূর্ণ রিফান্ড পাওয়া যাবে। কাজ শুরু হয়ে গেলে সম্পন্নকৃত ধাপ ও তৃতীয় পক্ষের API/গেটওয়ে খরচ অফেরতযোগ্য। চলমান মাসের সাবস্ক্রিপশন ফি সাধারণত অফেরতযোগ্য।',
    ],
  },
  {
    id: 'changes-to-scope',
    number: '১০',
    title: 'অতিরিক্ত কাজ ও পরিধি পরিবর্তন',
    paragraphs: [
      'চুক্তিবদ্ধ প্যাকেজের বাইরে নতুন কোনো কাস্টম মডিউল, পেমেন্ট গেটওয়ে বা অতিরিক্ত API ইন্টিগ্রেশনের প্রয়োজন হলে আলাদা কোটেশন ও লিখিত অনুমোদনের ভিত্তিতে তা সম্পন্ন করা হবে।',
    ],
  },
  {
    id: 'third-party-platforms',
    number: '১১',
    title: 'তৃতীয় পক্ষের প্ল্যাটফর্ম ও নির্ভরতা',
    paragraphs: [
      'Meta (Facebook/WhatsApp), Google Workspace, কুরিয়ার API বা LLM প্রোভাইডারের নিজস্ব সার্ভার বিভ্রাট বা API নীতিমালা পরিবর্তনের জন্য TNVCore দায়ী থাকবে না। তৃতীয় পক্ষের API পরিবর্তনের কারণে ওয়ার্কফ্লো আপডেটের প্রয়োজন হলে আলাদা রক্ষণাবেক্ষণ চার্জ প্রযোজ্য হতে পারে।',
    ],
  },
  {
    id: 'confidentiality',
    number: '১২',
    title: 'গোপনীয়তা রক্ষা (Confidentiality)',
    paragraphs: [
      'উভয় পক্ষ একে অপরের গোপনীয় ব্যবসায়িক, কারিগরি, আর্থিক ও রোগী/কাস্টমার সংক্রান্ত তথ্য সুরক্ষিত রাখবে এবং লিখিত অনুমতি বা আইনি বাধ্যবাধকতা ব্যতীত কোনো তৃতীয় পক্ষের কাছে প্রকাশ করবে না।',
    ],
  },
  {
    id: 'client-data-and-intellectual-property',
    number: '১৩',
    title: 'ডেটা মালিকানা ও মেধাস্বত্ব (Intellectual Property)',
    paragraphs: [
      'ক্লায়েন্টের ডেটা: সিস্টেমে এন্ট্রিকৃত সকল ব্যবসায়িক তথ্য, কাস্টমার তালিকা ও রোগীর রেকর্ডের পূর্ণ মালিকানা ক্লায়েন্টের থাকবে।',
      'সফটওয়্যার ও মেধাস্বত্ব: পূর্ণ পেমেন্ট সাপেক্ষে ক্লায়েন্টের জন্য বিশেষভাবে নির্মিত কাস্টম ডেলিভারেবল ক্লায়েন্টের হবে; তবে TNVCore-এর কোর SaaS আর্কিটেকচার (হেলথকেয়ার ওয়েব স্যুট), পুনর্ব্যবহারযোগ্য কোড মডিউল ও ফ্রেমওয়ার্কের মেধাস্বত্ব TNVCore-এর অধীনে থাকবে।',
    ],
  },
  {
    id: 'acceptable-use',
    number: '১৪',
    title: 'গ্রহণযোগ্য ব্যবহারের নীতিমালা (Acceptable Use)',
    paragraphs: [
      'TNVCore-এর সফটওয়্যার বা মেসেজিং অটোমেশন ব্যবহার করে নিচের কাজগুলো করা সম্পূর্ণ নিষিদ্ধ:',
    ],
    bullets: [
      'অননুমোদিত বাল্ক স্প্যাম মেসেজ পাঠানো বা টেলিযোগাযোগ আইন লঙ্ঘন করা।',
      'প্রয়োজনীয় সম্মতি ছাড়া কারো ব্যক্তিগত বা চিকিৎসা সংক্রান্ত তথ্য প্রক্রিয়াকরণ করা।',
      'সার্ভার বা নেটওয়ার্কে অননুমোদিত প্রবেশ বা সাইবার আক্রমণের চেষ্টা করা।',
      'যেকোনো প্রতারণামূলক বা বেআইনি ব্যবসায়িক কার্যক্রমে সিস্টেম ব্যবহার করা।',
    ],
  },
  {
    id: 'privacy-and-data-protection',
    number: '১৫',
    title: 'প্রাইভেসি ও ডেটা সুরক্ষা',
    paragraphs: [
      'ব্যক্তিগত ও অপারেশনাল তথ্য সংগ্রহ ও সুরক্ষার নিয়মাবলি আমাদের প্রাইভেসি পলিসি (/privacy-policy) অনুযায়ী পরিচালিত হয়। এন্টারপ্রাইজ ক্লায়েন্টদের প্রয়োজনে আলাদা NDA বা Data Processing Addendum (DPA) স্বাক্ষর করা যেতে পারে।',
    ],
  },
  {
    id: 'suspension-and-termination',
    number: '১৬',
    title: 'সেবা স্থগিত ও চুক্তি বাতিল',
    paragraphs: [
      'কোনো পক্ষ চুক্তির গুরুতর শর্ত ভঙ্গ করলে লিখিত নোটিশ প্রদানের ১৪ দিনের মধ্যে সমাধান না হলে চুক্তি বাতিল করা যাবে। এছাড়া নিরাপত্তা ঝুঁকি বা বেআইনি ব্যবহারের প্রমাণ পাওয়া গেলে TNVCore তাৎক্ষণিকভাবে অ্যাক্সেস স্থগিত করার অধিকার রাখে।',
    ],
  },
  {
    id: 'disclaimers',
    number: '১৭',
    title: 'ওয়ারেন্টি ডিসক্লেইমার',
    paragraphs: [
      'লিখিত চুক্তিতে সুনির্দিষ্টভাবে উল্লিখিত বিষয় ব্যতীত ওয়েবসাইট, হেলথকেয়ার ওয়েব স্যুট এবং সকল অটোমেশন সেবা "যেমন আছে" (AS IS) ভিত্তিতে প্রদান করা হয়।',
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '১৮',
    title: 'দায়বদ্ধতার সীমা (Limitation of Liability)',
    paragraphs: [
      'প্রযোজ্য আইনের সর্বোচ্চ সীমা অনুযায়ী, কোনো পরোক্ষ বা আনুষঙ্গিক ক্ষতির জন্য TNVCore দায়ী থাকবে না এবং যেকোনো দাবির ক্ষেত্রে TNVCore-এর সর্বোচ্চ দায়বদ্ধতা উক্ত ঘটনার পূর্ববর্তী ৩ মাসে ক্লায়েন্ট কর্তৃক পরিশোধিত সেবামূল্যের মধ্যে সীমাবদ্ধ থাকবে।',
    ],
  },
  {
    id: 'indemnification',
    number: '১৯',
    title: 'ক্ষতিপূরণ (Indemnification)',
    paragraphs: [
      'ক্লায়েন্ট কর্তৃক প্রদত্ত বেআইনি ডেটা বা সম্মতিবিহীন মার্কেটিং তালিকার কারণে উদ্ভূত যেকোনো তৃতীয় পক্ষের দাবি বা আইনি ব্যয়ের দায়ভার ক্লায়েন্ট বহন করবেন।',
    ],
  },
  {
    id: 'dispute-resolution-and-governing-law',
    number: '২০',
    title: 'বিরোধ নিষ্পত্তি ও প্রযোজ্য আইন',
    paragraphs: [
      'এই শর্তাবলি বাংলাদেশের প্রচলিত আইন অনুযায়ী পরিচালিত হবে। যেকোনো বিরোধ দেখা দিলে উভয় পক্ষ প্রথমে ৩০ দিনের মধ্যে পারস্পরিক আলোচনার মাধ্যমে সমাধানের চেষ্টা করবে; অন্যথায় বাংলাদেশের উপযুক্ত আদালতে নিষ্পত্তি করা হবে।',
    ],
  },
  {
    id: 'changes-to-terms',
    number: '২১',
    title: 'শর্তাবলির পরিবর্তন',
    paragraphs: [
      'TNVCore সময়ে সময়ে এই শর্তাবলি হালনাগাদ করতে পারে। পরিবর্তিত শর্তাবলি ওয়েবসাইটে প্রকাশের পর থেকে কার্যকর হবে।',
    ],
  },
  {
    id: 'contact-information',
    number: '২২',
    title: 'যোগাযোগের ঠিকানা',
    paragraphs: [
      'আইনি নোটিশ, চুক্তি বা টার্মস অব সার্ভিস সংক্রান্ত যেকোনো প্রশ্নের জন্য যোগাযোগ করুন:',
      `প্রতিষ্ঠানের নাম: ${legalConfig.placeholders.legalEntityName}`,
      `ইমেইল: ${legalConfig.placeholders.legalEmail}`,
      'অফিস ও স্থায়ী ঠিকানা: চৌডালা, গোমস্তাপুর, চাঁপাইনবাবগঞ্জ, বাংলাদেশ',
    ],
  },
];