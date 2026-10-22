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
      'November 1, 2026',
    lastUpdatedDate:
      process.env.NEXT_PUBLIC_POLICY_UPDATED_DATE ||
      'October 22, 2026',
    legalEntityName:
      process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME ||
      'TNVCore',
    registeredAddress:
      process.env.NEXT_PUBLIC_REGISTERED_ADDRESS ||
      'Dhaka, Bangladesh',
    privacyEmail: contactEmail,
    legalEmail: contactEmail,
    analyticsAndCookieTools:
      process.env.NEXT_PUBLIC_ANALYTICS_TOOLS ||
      'Essential session cookies only; no non-essential analytics or advertising cookies are currently used.',
    billingCurrency:
      process.env.NEXT_PUBLIC_BILLING_CURRENCY ||
      'USD',
    paymentMethods:
      process.env.NEXT_PUBLIC_PAYMENT_METHODS ||
        'Payoneer or bank transfer, where available and agreed in writing. Accepted payment methods will be stated on the invoice.',
    invoicePaymentWindow:
      process.env.NEXT_PUBLIC_INVOICE_WINDOW ||
      'Net 7 calendar days from the invoice date.',
    latePaymentRule:
      process.env.NEXT_PUBLIC_LATE_PAYMENT_RULE ||
      'No late-payment fee is currently charged. TNVCore may suspend services for overdue invoices after providing written notice and a reasonable opportunity to pay.',
    cancellationNoticePeriod:
      process.env.NEXT_PUBLIC_CANCELLATION_NOTICE ||
      '30 calendar days before the next billing date.',
    refundPolicyTerms:
      process.env.NEXT_PUBLIC_REFUND_POLICY ||
      'For one-time projects, clients may request a full refund before work begins. Once work has started, fees for work performed and approved non-refundable third-party costs are not refundable. For monthly retainers, fees for the current billing period are generally non-refundable once that period begins. Cancellation takes effect at the end of the applicable paid billing period. Any refund required by applicable law will be provided.',
    customDeliverableOwnership:
      process.env.NEXT_PUBLIC_DELIVERABLE_IP_TERMS ||
      'Upon full payment, the client owns the custom deliverables specifically created for and paid for under the applicable agreement, to the extent permitted by law. TNVCore retains ownership of its pre-existing tools, reusable templates, libraries, methods, and general know-how. Third-party software and components remain subject to their respective licenses.',
    liabilityCapFormula:
      process.env.NEXT_PUBLIC_LIABILITY_CAP ||
      'To the maximum extent permitted by applicable law, TNVCore’s aggregate liability arising from a claim will not exceed the total fees paid or payable by the client to TNVCore for the services giving rise to the claim during the three months immediately preceding the event giving rise to the claim. This limitation does not apply where liability cannot lawfully be limited or excluded.',
    governingLaw:
      process.env.NEXT_PUBLIC_GOVERNING_LAW ||
      'The laws of Bangladesh, subject to any mandatory laws that apply.',
    venueAndJurisdiction:
      process.env.NEXT_PUBLIC_JURISDICTION_VENUE ||
      'The competent courts of Bangladesh, subject to applicable law and any mandatory jurisdictional requirements.',
    disputeResolutionProcedure:
      process.env.NEXT_PUBLIC_DISPUTE_PROCEDURE ||
       'The parties will first attempt to resolve disputes through good-faith written negotiations for 30 calendar days. If unresolved, either party may pursue remedies before a competent court, subject to applicable law.'
  },
} as const;

export const privacyPolicySections: LegalSection[] = [
  {
    id: 'introduction-and-scope',
    number: '01',
    title: 'Introduction and Scope',
    paragraphs: [
      `This Privacy Policy explains how TNVCore (${legalConfig.placeholders.legalEntityName}, referred to as "TNVCore," "we," "us," or "our") collects, uses, processes, and safeguards information in connection with our website and our B2B operational services, including AI workflow automation, managed virtual assistance, CRM and lead operations, spreadsheet automation, and business intelligence reporting.`,
      'This Privacy Policy applies to visitors to our website, prospective business clients who submit inquiries or book discovery calls, and authorized representatives of business clients that engage TNVCore for services.',
      'Where TNVCore processes personal data strictly on behalf of a business client inside the client’s own software systems or connected workspaces, the client generally acts as the data controller (or business) and TNVCore acts as a service provider or data processor under the client’s instructions and any applicable commercial agreement.',
    ],
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information We Collect',
    paragraphs: [
      'We collect information that is reasonably necessary to communicate with prospective and active clients, scope and deliver automation and virtual assistant workflows, administer billing, and maintain the security of our website.',
    ],
    bullets: [
      'Contact and Professional Identity Data: Name, work email address, job title, company name, and jurisdiction provided when you submit our inquiry form, book a discovery call, or correspond with us.',
      'Business and Operational Inquiry Data: Descriptions of your operational bottlenecks, existing software stack, workflow requirements, SOP documentation, and project scope details that you choose to share.',
      'Account and Communication Records: Emails, meeting notes, shared project messages, task feedback, and support requests exchanged during discovery or active engagements.',
      'Billing and Transaction Records: Invoicing details, billing contact names, payment status, service tier history, and tax-related documentation required for accounting.',
      'Technical and Website Usage Data: IP address, browser type, device characteristics, operating system, referring URLs, pages viewed, and timestamps collected automatically when you browse our website.',
    ],
  },
  {
    id: 'client-data-and-connected-services',
    number: '03',
    title: 'Client Data and Connected Services',
    paragraphs: [
      'To deliver AI workflow automation, managed virtual assistance, CRM hygiene, and reporting services, clients may grant TNVCore access to third-party business applications such as CRM platforms, spreadsheets (including Microsoft Excel and Google Sheets), email inboxes, calendar systems, form builders, webhook automation tools, and project-management workspaces.',
      'Those connected systems may contain business records, customer contact lists, lead inquiries, sales pipelines, financial figures, and internal operational documents ("Client Operational Data"). TNVCore accesses and processes Client Operational Data solely to perform the agreed services, configure authorized automations, execute standard operating procedures, and troubleshoot workflow exceptions.',
      'Clients are responsible for ensuring they have the legal authority and any required notices or consents to share Client Operational Data with TNVCore and to authorize connections between their software tools.',
    ],
  },
  {
    id: 'how-we-use-information',
    number: '04',
    title: 'How We Use Information',
    paragraphs: [
      'We use the information we collect for specific, legitimate business and operational purposes:',
    ],
    bullets: [
      'Service Delivery and Execution: Designing, building, testing, monitoring, and maintaining automated workflows, spreadsheets, dashboards, and human-supervised virtual assistant tasks.',
      'Client Communication and Support: Responding to discovery inquiries, providing project updates, flagging workflow exceptions, and delivering scheduled operational reports.',
      'Billing and Contract Administration: Issuing proposals, processing invoices, tracking retainer utilization, and maintaining financial records.',
      'Troubleshooting and Quality Assurance: Auditing workflow logs, verifying data formatting, resolving API or integration failures, and supervising virtual assistant deliverables.',
      'Security and Fraud Prevention: Protecting our website, infrastructure, and client integrations against unauthorized access, abuse, or security incidents.',
      'Service Improvement: Analyzing aggregated, non-confidential usage patterns to improve our website usability and operational methodologies.',
    ],
  },
  {
    id: 'ai-and-third-party-processors',
    number: '05',
    title: 'AI and Third-Party Processors',
    paragraphs: [
      'Delivering modern business automation and managed operations requires the use of third-party infrastructure and software providers. Depending on the scope of your engagement and how our website is hosted, information may be processed by:',
    ],
    bullets: [
      'Cloud Hosting and Infrastructure Providers: Services that host our website, code repositories, and server endpoints.',
      'Workflow and Integration Platforms: Automation orchestrators, webhook relays, and API middleware used to connect business applications.',
      'Large Language Model (LLM) and AI Providers: Third-party AI APIs used for tasks such as lead categorization, text summarization, data extraction, or report drafting when part of an agreed workflow.',
      'Productivity, Communication, and Billing Tools: Email services, scheduling tools, document workspaces, analytics utilities, and payment processors.',
    ],
    closingParagraphs: [
      'TNVCore does not intentionally submit confidential Client Operational Data to third-party AI systems beyond what is necessary to perform an authorized task or workflow agreed with the client. Where AI processing is part of a client workflow, data handling is subject to the configured architecture and the applicable terms and privacy commitments of the underlying AI provider.',
    ],
  },
  {
    id: 'confidentiality-and-data-minimization',
    number: '06',
    title: 'Confidentiality and Data Minimization',
    paragraphs: [
      'We apply practical data-minimization principles across both automated workflows and human virtual assistant assignments:',
    ],
    bullets: [
      'Scoped Access: We request access only to the specific tools, folders, spreadsheets, or CRM views reasonably needed to complete the agreed scope of work.',
      'Role-Based Assignment: Access to client systems is restricted to assigned operational personnel and technical specialists who require it for delivery, quality review, or support.',
      'Payload Minimization: When configuring webhooks and AI prompts, we aim to pass only the data fields required for the specific validation, routing, or reporting step.',
    ],
  },
  {
    id: 'data-sharing',
    number: '07',
    title: 'Data Sharing and Disclosure',
    paragraphs: [
      'TNVCore does not sell your personal information or Client Operational Data to data brokers or third-party advertisers. We share information only in the following limited circumstances:',
    ],
    bullets: [
      'Authorized Service Providers and Subprocessors: With vetted hosting, automation, communications, payment, and operational support providers that process data on our behalf to deliver our services.',
      'Client-Authorized Integrations: With the third-party software platforms (such as your CRM, spreadsheet workspace, or messaging tool) that you instruct us to connect.',
      'Legal and Regulatory Obligations: When required by applicable law, subpoena, court order, or valid governmental request.',
      'Protection of Rights and Security: When reasonably necessary to enforce our Terms of Service, prevent fraud or malicious automation, or protect the safety, rights, or property of TNVCore, our clients, or others.',
      'Business Transfers: In connection with a merger, acquisition, financing, reorganization, or sale of all or part of our business assets, subject to appropriate confidentiality protections.',
    ],
  },
  {
    id: 'data-retention-and-deletion',
    number: '08',
    title: 'Data Retention and Deletion',
    paragraphs: [
      'We retain personal information and operational records only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, including delivering active services, maintaining audit and troubleshooting logs during an engagement, complying with tax, accounting, and legal obligations, and resolving disputes.',
      'Upon completion or termination of a client engagement, clients may revoke TNVCore’s access credentials to their connected systems and request the return or deletion of client-provided credentials and temporary working files in our possession. We will honor deletion requests within a reasonable timeframe, subject to mandatory legal, tax, accounting, or dispute-resolution retention requirements and routine encrypted backup cycles.',
    ],
  },
  {
    id: 'security',
    number: '09',
    title: 'Security Safeguards',
    paragraphs: [
      'We implement reasonable administrative, technical, and organizational measures designed to protect information against unauthorized access, accidental loss, alteration, or disclosure. These measures include encrypted transport (HTTPS/TLS), scoped access permissions, credential hygiene practices, and human review checkpoints on sensitive workflows.',
      'However, no internet transmission, cloud storage environment, API integration, or automated system can be guaranteed to be 100% secure. Clients remain responsible for maintaining strong access controls, multi-factor authentication, and role permissions within their own third-party software accounts.',
    ],
  },
  {
    id: 'cookies-and-analytics',
    number: '10',
    title: 'Cookies and Analytics',
    paragraphs: [
      'Our website may use essential cookies, local storage, and similar technical mechanisms to ensure proper site functionality, security, and form submission integrity. We may also use privacy-conscious analytics tools to understand aggregate page traffic, navigation performance, and visitor engagement.',
      `Current Analytics & Cookie Configuration: ${legalConfig.placeholders.analyticsAndCookieTools}.`,
      'You can manage or block cookies through your browser settings, though disabling strictly necessary technical storage may affect certain interactive features of the website.',
    ],
  },
  {
    id: 'international-data-transfers',
    number: '11',
    title: 'International Data Transfers',
    paragraphs: [
      'TNVCore serves B2B clients internationally—including in the United States, the United Kingdom, Canada, and Australia—and our operational team members, cloud infrastructure, and third-party software providers may be located in multiple jurisdictions outside your home country.',
      'When personal information is transferred across borders, it may be subject to the laws of the destination jurisdiction. Where required by applicable data-protection laws, we work with clients to implement appropriate transfer mechanisms or contractual safeguards.',
    ],
  },
  {
    id: 'privacy-rights',
    number: '12',
    title: 'Your Privacy Rights',
    paragraphs: [
      'Depending on your location and the laws applicable to you, you may have specific rights regarding your personal information, which may include:',
    ],
    bullets: [
      'The right to request access to the personal information we hold about you.',
      'The right to request correction of inaccurate or incomplete personal information.',
      'The right to request deletion of your personal information, subject to legal and contractual exceptions.',
      'The right to object to or request restriction of certain processing activities.',
      'The right to withdraw consent where processing is based on your consent.',
    ],
    closingParagraphs: [
      'To exercise any applicable privacy right, please contact us using the privacy contact details in Section 15. We may need to verify your identity and authority before fulfilling your request. If your request relates to data stored inside a TNVCore client’s own CRM or business system, we may direct your request to that client as the responsible data controller.',
    ],
  },
  {
    id: 'childrens-privacy',
    number: '13',
    title: 'Children’s Privacy',
    paragraphs: [
      'TNVCore’s website and services are designed exclusively for businesses, commercial entities, and adult professionals. We do not knowingly market to or collect personal information from children under the age of 18 (or the applicable age of majority). If you believe a child has submitted personal information to us, please contact us so we can take appropriate steps to remove it.',
    ],
  },
  {
    id: 'policy-updates',
    number: '14',
    title: 'Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes in our operational practices, service offerings, third-party processors, or legal obligations. When we publish updates, we will revise the "Last Updated" date at the top of this page. Material changes affecting active client engagements will be communicated through reasonable notice.',
    ],
  },
  {
    id: 'contact-information',
    number: '15',
    title: 'Contact Information',
    paragraphs: [
      'If you have questions, requests, or concerns about this Privacy Policy or our data-handling practices, please contact us at:',
      `Entity Name: ${legalConfig.placeholders.legalEntityName}`,
      `Privacy Contact Email: ${legalConfig.placeholders.privacyEmail}`,
      `Registered Address: ${legalConfig.placeholders.registeredAddress}`,
    ],
  },
];

export const termsOfServiceSections: LegalSection[] = [
  {
    id: 'acceptance-of-terms',
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      `These Terms of Service ("Terms") govern your access to and use of the TNVCore website and any operational, automation, virtual assistance, reporting, or consulting services provided by TNVCore (${legalConfig.placeholders.legalEntityName}, "TNVCore," "we," "us," or "our").`,
      'By accessing our website, submitting an operational inquiry, booking a discovery call, or purchasing or using our services on behalf of a business, you agree to be bound by these Terms and represent that you have the authority to bind the business entity you represent ("Client" or "you"). If you do not agree to these Terms, do not use our website or services.',
    ],
  },
  {
    id: 'services-provided',
    number: '02',
    title: 'Services Provided',
    paragraphs: [
      'TNVCore provides business-to-business operational and technical services, including:',
    ],
    bullets: [
      'AI Workflow Automation: Designing, configuring, testing, and documenting automated workflows across existing business applications.',
      'Managed Virtual Assistance: Providing human-supervised administrative support for recurring data entry, inbox triage, document preparation, and task coordination.',
      'CRM and Lead Operations: Maintaining CRM records, organizing lead lists, updating sales pipelines, and configuring follow-up workflows.',
      'Reporting and Business Intelligence: Automating Microsoft Excel and Google Sheets trackers, building KPI dashboards, validating operational data, and preparing recurring performance summaries.',
    ],
  },
  {
    id: 'service-agreements-and-scope',
    number: '03',
    title: 'Service Agreements and Scope',
    paragraphs: [
      'Descriptions and illustrative packages on our website (such as Workflow Sprint, Managed Operations, and Growth Operations) are for informational and scoping purposes and do not constitute a binding offer for unlimited services.',
      'The specific deliverables, workflow boundaries, supported software tools, allocated virtual assistant capacity, response windows, working hours, turnaround times, and exclusions for your engagement will be defined in a written Statement of Work (SOW), proposal, order form, or master services agreement agreed between TNVCore and the Client ("Service Agreement"). In the event of a direct conflict between these Terms and an executed Service Agreement, the executed Service Agreement will govern to the extent of that conflict.',
    ],
  },
  {
    id: 'client-responsibilities',
    number: '04',
    title: 'Client Responsibilities',
    paragraphs: [
      'Successful automation and managed operations depend on active collaboration. The Client agrees to:',
    ],
    bullets: [
      'Provide accurate, complete, and timely information regarding current business processes, data structures, and operational requirements.',
      'Maintain valid licenses, subscriptions, and accounts for all third-party software tools, APIs, and platforms used in the Client’s workflows.',
      'Grant TNVCore personnel appropriate, scoped access credentials or permissions necessary to perform the agreed services, and promptly revoke access when no longer required.',
      'Ensure that all instructions, data, contact lists, and workflows provided to TNVCore comply with applicable laws, privacy regulations, anti-spam rules, and third-party platform terms.',
      'Review and approve deliverables, test environments, and exception-handling rules within a reasonable timeframe.',
    ],
  },
  {
    id: 'ai-and-automation-limitations',
    number: '05',
    title: 'AI and Automation Limitations',
    paragraphs: [
      'Client acknowledges that artificial intelligence models, large language models, webhook triggers, and automated scripts have inherent technical limitations. AI-generated classifications, summaries, or extracted fields may occasionally be inaccurate, incomplete, improperly formatted, or affected by upstream API changes.',
      'While TNVCore designs workflows with validation rules and offers human-supervised delivery within the agreed scope, automated systems should not be relied upon as the sole decision-maker for high-risk, legal, financial, medical, compliance, or irreversible business actions. Consequential outputs and critical records require appropriate human review and verification.',
    ],
  },
  {
    id: 'no-guaranteed-results',
    number: '06',
    title: 'No Guaranteed Results',
    paragraphs: [
      'TNVCore commits to delivering agreed services with professional care and technical competence. However, unless expressly stated in a signed Service Agreement, TNVCore does not guarantee specific revenue increases, lead conversion rates, sales outcomes, exact hours saved, or guaranteed cost reductions. Any workload estimators, example pipelines, or dashboard visuals on our website are illustrative only.',
    ],
  },
  {
    id: 'fees-and-payments',
    number: '07',
    title: 'Fees, Invoicing, and Payments',
    paragraphs: [
      'Client agrees to pay the setup fees, sprint fees, or recurring monthly retainer fees specified in the applicable Service Agreement or invoice.',
    ],
    bullets: [
      `Currency & Payment Methods: Fees are billed in ${legalConfig.placeholders.billingCurrency} via ${legalConfig.placeholders.paymentMethods}.`,
      `Payment Timing: Unless otherwise specified in writing, invoices are payable according to the following schedule: ${legalConfig.placeholders.invoicePaymentWindow}.`,
      'Third-Party Software Costs: Unless explicitly included in a written quote, Client is directly responsible for all third-party software subscriptions, API usage charges, AI token costs, and platform licensing fees required to run Client workflows.',
      'Taxes: Quoted fees are exclusive of applicable sales, use, value-added, or withholding taxes, which are the responsibility of the Client (excluding taxes on TNVCore’s net income).',
      `Late Payments: Overdue balances may be subject to ${legalConfig.placeholders.latePaymentRule} and may result in temporary suspension of active services or workflow monitoring until the account is brought current.`,
    ],
  },
  {
    id: 'subscriptions-renewals-and-cancellation',
    number: '08',
    title: 'Subscriptions, Renewals, and Cancellation',
    paragraphs: [
      'Recurring managed service packages (such as Managed Operations and Growth Operations) bill on a recurring monthly basis unless a different term is specified in your Service Agreement.',
    ],
    bullets: [
      `Cancellation & Notice Period: Either party may cancel a recurring monthly retainer by providing written notice at least ${legalConfig.placeholders.cancellationNoticePeriod}.`,
      'Unused Capacity: Unless otherwise agreed in writing, recurring monthly virtual assistant and operational support capacity is allocated for the applicable billing month and does not roll over to subsequent months.',
      `Refunds: ${legalConfig.placeholders.refundPolicyTerms}.`,
    ],
  },
  {
    id: 'changes-to-scope',
    number: '09',
    title: 'Changes to Scope and Out-of-Scope Work',
    paragraphs: [
      'Any requests for additional automation builds, new software integrations, major structural changes to existing spreadsheets or CRMs, or task volumes exceeding the agreed monthly tier will be treated as out-of-scope work. TNVCore will notify the Client and provide a separate quote or change order for written approval before performing material out-of-scope work.',
    ],
  },
  {
    id: 'third-party-platforms',
    number: '10',
    title: 'Third-Party Platforms and Dependencies',
    paragraphs: [
      'TNVCore’s services frequently connect and operate within third-party software platforms, APIs, cloud services, and AI providers that are not owned or controlled by TNVCore. TNVCore is not responsible for the uptime, availability, rate limits, pricing changes, policy changes, data loss, or breaking API updates of any third-party platform. If a third-party provider modifies its API or system behavior, fixing or re-architecting the affected workflow may require a scoped maintenance update or revised quote.',
    ],
  },
  {
    id: 'confidentiality',
    number: '11',
    title: 'Confidentiality',
    paragraphs: [
      'Each party ("Receiving Party") agrees to keep confidential and not disclose to unauthorized third parties any non-public business, operational, technical, financial, or customer information disclosed by the other party ("Disclosing Party") that is marked confidential or should reasonably be understood to be confidential given the nature of the information ("Confidential Information").',
      'The Receiving Party will use Confidential Information solely to perform obligations or exercise rights under these Terms and the applicable Service Agreement. Confidentiality obligations do not apply to information that is publicly available through no breach of these Terms, was lawfully known prior to disclosure, is independently developed without reference to Confidential Information, or is required to be disclosed by law or court order.',
    ],
  },
  {
    id: 'client-data-and-intellectual-property',
    number: '12',
    title: 'Client Data and Intellectual Property',
    paragraphs: [
      'Client Ownership: As between the parties, the Client retains all right, title, and interest in and to all Client Operational Data, pre-existing business records, brand assets, and proprietary materials provided to TNVCore.',
      `Custom Deliverables: ${legalConfig.placeholders.customDeliverableOwnership}.`,
      'TNVCore Background IP & Know-How: TNVCore retains all right, title, and interest in and to its pre-existing methodologies, general operational know-how, reusable script patterns, generic workflow templates, and internal tools developed independently of Client Confidential Information.',
    ],
  },
  {
    id: 'acceptable-use',
    number: '13',
    title: 'Acceptable Use',
    paragraphs: [
      'Client agrees not to instruct or use TNVCore’s services or automated workflows to:',
    ],
    bullets: [
      'Send unlawful unsolicited commercial communications (spam) or violate applicable telemarketing or electronic marketing laws.',
      'Scrape, harvest, or process data in violation of applicable privacy laws, intellectual property rights, or third-party terms of service.',
      'Transmit malware, conduct unauthorized security probing, or disrupt third-party networks.',
      'Engage in fraudulent, deceptive, defamatory, or illegal business practices.',
    ],
  },
  {
    id: 'privacy-and-data-protection',
    number: '14',
    title: 'Privacy and Data Protection',
    paragraphs: [
      'Our collection and handling of information in connection with our website and services are described in our Privacy Policy (/privacy-policy). Where the nature of the Client’s data or jurisdiction requires a separate Data Processing Addendum (DPA) or specific contractual safeguards before processing personal data, the Client is responsible for notifying TNVCore prior to granting system access so appropriate terms can be executed.',
    ],
  },
  {
    id: 'suspension-and-termination',
    number: '15',
    title: 'Suspension and Termination',
    paragraphs: [
      'TNVCore reserves the right to suspend or terminate service delivery or workflow monitoring upon written notice if: (a) Client fails to pay undisputed fees when due after a reasonable cure period; (b) Client instructs TNVCore to perform unlawful actions or violate third-party platform terms; (c) Client’s connected systems pose a material security risk; or (d) either party commits a material breach of these Terms or the Service Agreement that remains uncured for fourteen (14) days after written notice.',
      'Upon termination, Client remains responsible for fees incurred for services rendered through the effective termination date.',
    ],
  },
  {
    id: 'disclaimers',
    number: '16',
    title: 'Disclaimers of Warranties',
    paragraphs: [
      'EXCEPT AS EXPRESSLY SET FORTH IN A WRITTEN SERVICE AGREEMENT AND TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE WEBSITE AND ALL SERVICES, AUTOMATIONS, SCRIPTS, AND DELIVERABLES ARE PROVIDED "AS IS" AND "AS AVAILABLE." TNVCORE DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT, AS WELL AS ANY WARRANTIES THAT AUTOMATED WORKFLOWS OR THIRD-PARTY INTEGRATIONS WILL BE UNINTERRUPTED OR ERROR-FREE.',
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '17',
    title: 'Limitation of Liability',
    paragraphs: [
      'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT WILL EITHER PARTY BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, GOODWILL, OR BUSINESS INTERRUPTION ARISING OUT OF OR RELATED TO THESE TERMS OR THE SERVICES, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.',
      `TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, TNVCORE’S TOTAL CUMULATIVE LIABILITY ARISING OUT OF OR RELATED TO THESE TERMS OR ANY SERVICE AGREEMENT WILL NOT EXCEED ${legalConfig.placeholders.liabilityCapFormula}.`,
      'NOTHING IN THESE TERMS EXCLUDES OR LIMITS LIABILITY THAT CANNOT LEGALLY BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW (SUCH AS LIABILITY FOR FRAUD OR WILLFUL MISCONDUCT).',
    ],
  },
  {
    id: 'indemnification',
    number: '18',
    title: 'Indemnification',
    paragraphs: [
      'To the extent permitted by applicable law, Client agrees to defend, indemnify, and hold harmless TNVCore and its personnel from and against any third-party claims, damages, liabilities, and reasonable legal expenses arising out of: (a) Client Operational Data or materials provided by Client that infringe third-party rights or violate applicable privacy or marketing laws; (b) Client’s breach of Section 4 (Client Responsibilities) or Section 13 (Acceptable Use); or (c) actions taken by TNVCore in direct compliance with Client’s specific written instructions.',
    ],
  },
  {
    id: 'dispute-resolution-and-governing-law',
    number: '19',
    title: 'Dispute Resolution and Governing Law',
    paragraphs: [
      `Governing Law: These Terms and any dispute arising out of or relating to them will be governed by the laws of ${legalConfig.placeholders.governingLaw}, without regard to conflict-of-law principles.`,
      `Dispute Resolution Procedure: ${legalConfig.placeholders.disputeResolutionProcedure}.`,
      `Venue and Jurisdiction: Subject to any agreed dispute resolution procedure above, the parties submit to the jurisdiction and venue of ${legalConfig.placeholders.venueAndJurisdiction}.`,
    ],
  },
  {
    id: 'changes-to-terms',
    number: '20',
    title: 'Changes to These Terms',
    paragraphs: [
      'We may revise these Terms from time to time by posting an updated version on this page and updating the "Last Updated" date. Revised Terms apply to website use from the date of publication and to new Service Agreements entered into after that date, unless otherwise agreed in writing for existing client engagements.',
    ],
  },
  {
    id: 'contact-information',
    number: '21',
    title: 'Contact Information',
    paragraphs: [
      'For legal notices, contract inquiries, or questions regarding these Terms of Service, please contact:',
      `Entity Name: ${legalConfig.placeholders.legalEntityName}`,
      `Legal & Business Email: ${legalConfig.placeholders.legalEmail}`,
      `Registered Address: ${legalConfig.placeholders.registeredAddress}`,
    ],
  },
];