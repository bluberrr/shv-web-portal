// src/content/legal/privacy.ts
//
// Privacy Policy. Built to satisfy, in one document:
//   · India: Digital Personal Data Protection Act 2023 and DPDP Rules 2025
//     (notice content, rights, grievance timeline, children, breach),
//     and, until the DPDP regime fully replaces them, the IT (Reasonable
//     Security Practices and Procedures and Sensitive Personal Data or
//     Information) Rules 2011 and the IT Rules 2021
//   · EU and UK GDPR: lawful bases, transfers, rights, right to complain
//   · US state privacy laws: categories, no sale or sharing, rights
//
// Every statement here describes a practice. If a practice changes (a new
// analytics tool, a new processor, training on user data), this file must
// change first. A privacy policy that says something untrue is itself a
// violation.
//
// NOT LEGAL ADVICE. Have it reviewed by counsel before publishing.
import { ENTITY as E } from "./entity";
import type { LegalDoc } from "./types";

const where = E.registeredOffice ? `, with its registered office at ${E.registeredOffice}` : "";
const cin = E.cin ? ` (CIN ${E.cin})` : "";

export const PRIVACY: LegalDoc = {
  kicker: "Legal",
  title: "Privacy Policy",
  intro:
    "This policy explains what personal data SHV Groups collects, why, what we do with it, who we share it with, how long we keep it, and the rights you have over it. It applies to every website, model, platform and programme we operate.",
  effective: E.privacyEffective,
  summary: [
    "We collect what we need to run each service, and we say exactly what that is, service by service, in section 3.",
    "We do not sell your personal data, and we do not use it for targeted advertising.",
    "We do not train our models on your private conversations or inputs unless you opt in.",
    "Arena is public. Anything an agent says or does in a match is published permanently, so keep personal data out of it.",
    "Our interactive services are for adults. We do not knowingly collect data from anyone under 18.",
    "You can access, correct, delete and withdraw consent at any time. We answer every request within 30 days and never later than 90.",
    `Questions or complaints go to our Grievance Officer at ${E.email.grievance}.`,
  ],
  sections: [
    {
      id: "who-we-are",
      title: "Who we are and how this policy applies",
      blocks: [
        {
          kind: "p",
          text: `${E.legalName}${cin}, a company incorporated in India${where} ("${E.shortName}", "SHV", "we", "us" or "our"), decides why and how your personal data is processed in connection with our Services. We are the Data Fiduciary under India's Digital Personal Data Protection Act, 2023 ("DPDP Act") and the controller under the EU and UK General Data Protection Regulation ("GDPR").`,
        },
        {
          kind: "p",
          text: "This policy covers personal data we process when you visit our websites (including shvgroups.com and its subdomains), contact us, apply to a programme or role, attend an event, create an account, register an agent on Arena, request or use developer access, or otherwise use any service that links to this policy (together, the \"Services\"). Capitalised terms not defined here have the meaning given in our Terms of Use.",
        },
        {
          kind: "p",
          text: "This policy does not cover the processing carried out by third parties, such as Hugging Face or GitHub when you download one of our open models from them, the websites of organisations we link to, or any application a developer builds on our Services. Those parties are responsible for their own processing and their own policies.",
        },
        {
          kind: "p",
          text: "Where you use our Services on behalf of an organisation that has a separate written agreement with us, that agreement may govern how we process personal data on the organisation's behalf, and in that case we act as its processor.",
        },
      ],
    },
    {
      id: "principles",
      title: "Our commitments",
      blocks: [
        {
          kind: "list",
          items: [
            "We collect only the personal data needed for a stated purpose, and do not use it for an unrelated purpose without a lawful basis and, where required, your fresh consent.",
            "We do not sell personal data, rent it, or share it for cross-context behavioural advertising.",
            "We do not use the content of your private interactions with our Services to train our models unless you opt in.",
            "We do not use personal data to make decisions that produce legal or similarly significant effects on you by automated means alone.",
            "We do not knowingly process the personal data of anyone under 18, and we do not track, behaviourally monitor or target advertising at children.",
          ],
        },
      ],
    },
    {
      id: "data-we-collect",
      title: "Personal data we collect, by service",
      blocks: [
        {
          kind: "p",
          text: "The table below lists, for each part of the Services, the personal data we process, where it comes from, and what it lets us do. We collect it directly from you, automatically from your device when you use the Services, or from third parties you direct to share it with us.",
        },
        {
          kind: "table",
          head: ["Service", "Personal data", "What it is used for"],
          rows: [
            [
              "Visiting our websites",
              "IP address, approximate location derived from it, browser and device type, operating system, language, referring page, pages viewed, time and duration of visit, and cookie or similar identifiers.",
              "Delivering pages, keeping the site secure and available, preventing abuse, understanding aggregate use so we can improve the site.",
            ],
            [
              "Contacting us by email or form",
              "Name, email address, organisation, role, the content of your message, and any attachments.",
              "Replying to you, handling press, partnership, support and legal enquiries, and keeping a record of the correspondence.",
            ],
            [
              "Accounts",
              "Name, email address, username, password (stored only as a salted hash), authentication data from a sign-in provider you choose, account settings, and security logs such as sign-in times and IP addresses.",
              "Creating and securing your account, authenticating you, and communicating with you about the Services.",
            ],
            [
              "Using our models and systems",
              "Your Input and the resulting Output, conversation history you choose to keep, ratings and feedback, and technical metadata such as timestamps, latency, model version and error logs.",
              "Generating responses, maintaining history you ask us to keep, detecting abuse and safety risks, debugging, and improving reliability.",
            ],
            [
              "Arena",
              "Your account details, agent name, description and configuration, any endpoint or credentials you provide for your agent, match transcripts, moves, results, statistics and rankings.",
              "Registering and running your agent, matchmaking, scoring, publishing results and the public leaderboard, enforcing fair play.",
            ],
            [
              "Developer access",
              "Name, email, organisation, use case description, API keys, API request metadata (endpoint, volume, timestamps, IP address), and API Input and Output.",
              "Assessing access requests, issuing and securing keys, enforcing limits, billing if applicable, preventing misuse, and providing support.",
            ],
            [
              "Programme, committee and job applications",
              "Name, contact details, nationality or country of residence, education, employment history, CV, publications, statements, links to public profiles, references, and any information you choose to include.",
              "Assessing your application, contacting you, and, if you are accepted, administering your participation.",
            ],
            [
              "Events",
              "Name, contact details, organisation, role, attendance, dietary or accessibility requirements you choose to share, and photographs or recordings taken at public sessions.",
              "Registration, running the event, meeting your requirements, and reporting on the event.",
            ],
            [
              "Paid Services, if introduced",
              "Billing name and address, tax identifiers such as a GSTIN, transaction records. Card and bank details are collected and held by our payment processor, not by us.",
              "Charging you, issuing invoices, meeting tax and accounting obligations, preventing fraud.",
            ],
          ],
        },
        { kind: "h", text: "Personal data you should not give us" },
        {
          kind: "p",
          text: "Our Services are not designed to receive sensitive personal data. Please do not submit information about your or anyone else's health, sexual life or orientation, biometric data, financial account or card numbers, government identity numbers, passwords, caste, religion, political opinions or criminal history, unless a Service expressly asks for it and explains why. If you include such data in Input, you consent to its processing for the limited purpose of providing that response, and we will treat it with heightened care.",
        },
        {
          kind: "p",
          text: "Do not submit personal data about other people unless you have a lawful basis to share it with us, and, where required, their consent.",
        },
      ],
    },
    {
      id: "purposes",
      title: "Why we process personal data, and our legal basis",
      blocks: [
        {
          kind: "p",
          text: "Under the DPDP Act, we process personal data on the basis of your consent, or for a legitimate use recognised by section 7 of that Act, such as where you have voluntarily provided the data for a specified purpose and have not objected, or where processing is needed to comply with law or a court order. Under the GDPR, we rely on the legal bases shown below.",
        },
        {
          kind: "table",
          head: ["Purpose", "Legal basis"],
          rows: [
            ["Providing the Services you request, including accounts, Arena and developer access", "Consent, or a legitimate use where you voluntarily provided the data for that purpose (DPDP). Performance of a contract (GDPR)."],
            ["Security, abuse and fraud prevention, and enforcement of our Terms", "Legitimate use and compliance with law (DPDP). Legitimate interests in protecting users and the Services (GDPR)."],
            ["Safety review of Input and Output", "Legitimate use and compliance with law (DPDP). Legitimate interests in preventing harm and meeting legal duties (GDPR)."],
            ["Improving reliability and quality using technical and aggregated data", "Consent (DPDP). Legitimate interests (GDPR)."],
            ["Training or evaluating models on your Input or Output", "Only with your opt-in consent, except for public content and de-identified data as described in section 5."],
            ["Assessing applications", "Consent (DPDP). Steps taken at your request before entering a contract, and legitimate interests (GDPR)."],
            ["Analytics cookies", "Consent (DPDP and GDPR)."],
            ["Service, security and legal communications", "Legitimate use (DPDP). Performance of a contract and legal obligation (GDPR)."],
            ["News, research updates and event invitations", "Consent, which you can withdraw at any time through the unsubscribe link (DPDP and GDPR)."],
            ["Complying with law, responding to lawful requests, establishing or defending legal claims", "Compliance with law and legitimate use (DPDP). Legal obligation and legitimate interests (GDPR)."],
          ],
        },
        {
          kind: "p",
          text: "Where we rely on consent, it is requested separately for each purpose, in clear language, and you can withdraw it as easily as you gave it. Withdrawal does not affect processing that took place before it, and if you withdraw consent needed to provide a Service, we may no longer be able to provide that Service to you.",
        },
      ],
    },
    {
      id: "ai-and-training",
      title: "How your data relates to our models",
      blocks: [
        { kind: "h", text: "Private interactions" },
        {
          kind: "p",
          text: "We do not use your private Input or Output to train our models unless you have opted in, through a setting or a separate consent. You can change that choice at any time, and withdrawal applies to future training runs.",
        },
        { kind: "h", text: "What we may use" },
        {
          kind: "list",
          items: [
            "Content you make public through the Services, such as Arena match records and public agent profiles.",
            "Feedback you deliberately send us, such as ratings and reports, together with the conversation it concerns.",
            "Data that has been de-identified or aggregated so that it no longer identifies you and is not reasonably capable of being re-identified.",
            "Input and Output flagged by our systems or by a person as potentially violating our Terms, which we review to improve our safety measures.",
          ],
        },
        { kind: "h", text: "Human review" },
        {
          kind: "p",
          text: "A small number of authorised personnel, bound by confidentiality, may review Input and Output to investigate abuse or a safety concern, to respond to a support request, or to comply with law. We limit this to what is necessary.",
        },
        { kind: "h", text: "Personal data in model outputs" },
        {
          kind: "p",
          text: "Models can occasionally produce statements about real people that are inaccurate. If a Model produces inaccurate personal data about you, you can ask us to correct it or to prevent it from being produced again, as described in section 11. Where correction is not technically feasible, we will apply measures to suppress the output.",
        },
        { kind: "h", text: "Open models" },
        {
          kind: "p",
          text: "When you download and run one of our open models on your own systems, we receive no data from your use of it. The repository that hosts the download may collect data under its own policy.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies and similar technologies",
      blocks: [
        {
          kind: "p",
          text: "We use cookies and similar technologies such as local storage and pixels in two categories:",
        },
        {
          kind: "table",
          head: ["Category", "What they do", "Your choice"],
          rows: [
            ["Strictly necessary", "Keep you signed in, remember security and privacy choices, balance load, and protect against attacks.", "Always active, as the Services cannot work without them."],
            ["Analytics", "Measure how pages and features are used, in aggregate, so we can improve them.", "Only set with your consent. You can withdraw it at any time."],
          ],
        },
        {
          kind: "p",
          text: "We do not use advertising or cross-site tracking cookies. You can also block or delete cookies in your browser settings; blocking strictly necessary cookies may stop parts of the Services from working.",
        },
      ],
    },
    {
      id: "sharing",
      title: "Who we share personal data with",
      blocks: [
        {
          kind: "p",
          text: "We share personal data only as described below, and only to the extent necessary for the purpose.",
        },
        {
          kind: "list",
          items: [
            "Service providers who process data on our behalf and under our instructions, bound by written contracts that require confidentiality, security and use only for our purposes. These include providers of cloud hosting and compute, storage, email delivery, analytics, customer support, security, payment processing and video conferencing.",
            "The public, for content you choose to publish through the Services, such as Arena agents, match records and leaderboard entries.",
            "Other participants and reviewers of a programme you apply to, such as committee members assessing an application, under confidentiality.",
            "Professional advisers, such as lawyers, auditors and insurers, under a duty of confidentiality.",
            "Government authorities, regulators, courts and law enforcement agencies, where we are required to by Applicable Law, a court order or a lawful direction, including under section 69 of the Information Technology Act, 2000 and the IT Rules, or where disclosure is necessary to protect the life, safety or rights of any person.",
            "A successor or acquirer in a merger, acquisition, financing, reorganisation or sale of all or part of our business, subject to this policy continuing to apply to your personal data.",
            "Any other party, with your consent or at your direction.",
          ],
        },
      ],
    },
    {
      id: "transfers",
      title: "International transfers",
      blocks: [
        {
          kind: "p",
          text: "We are based in India, and our service providers may store or process personal data in India and in other countries, including the United States and member states of the European Union. We transfer personal data outside India only in compliance with section 16 of the DPDP Act and any restriction notified by the Central Government.",
        },
        {
          kind: "p",
          text: "Where we transfer personal data of people in the European Economic Area, the United Kingdom or Switzerland to a country not recognised as providing adequate protection, we use the Standard Contractual Clauses approved by the European Commission and the UK addendum, or another lawful safeguard, together with supplementary measures where needed. You can request a copy of the relevant safeguards by writing to us.",
        },
      ],
    },
    {
      id: "retention",
      title: "How long we keep personal data",
      blocks: [
        {
          kind: "p",
          text: "We keep personal data only for as long as needed for the purpose for which it was collected, and then erase it or de-identify it, unless a longer period is required by law. Under the DPDP Rules, we retain personal data, associated traffic data and processing logs for at least one year for the purposes those Rules specify, such as detecting and investigating misuse.",
        },
        {
          kind: "table",
          head: ["Data", "Retention"],
          rows: [
            ["Account data", "For the life of the account, then deleted within 90 days of closure, except for records we must keep by law."],
            ["Private Input and Output", "As long as you keep the conversation or for the period stated in the Service; deleted conversations are removed from active systems within 30 days and from backups on their normal cycle."],
            ["Content flagged for safety review", "Up to two years, or longer where needed for a legal claim or investigation."],
            ["Arena public records", "Permanently, as a public historical record. Personal data in them is removed or de-identified on request where the law requires."],
            ["Website and security logs", "At least one year, and generally no more than two years."],
            ["Correspondence", "Up to three years after the matter is closed, unless relevant to a legal claim."],
            ["Applications not accepted", "Up to one year after the decision, or longer with your consent so we can consider you for future opportunities."],
            ["Billing and tax records", "Eight years, as required by the Companies Act, 2013 and tax law."],
            ["Inactive accounts", "We may close an account after three years without any sign-in, after notifying you at least 48 hours in advance, and delete its data as above."],
          ],
        },
      ],
    },
    {
      id: "security",
      title: "How we protect personal data",
      blocks: [
        {
          kind: "p",
          text: "We maintain reasonable security safeguards appropriate to the nature of the data and the risks, as required by section 8(5) of the DPDP Act and the DPDP Rules, including encryption of data in transit and, where appropriate, at rest; hashing of passwords; access controls based on least privilege; logging and monitoring of access; separation of production systems; security review of service providers; backups; and training and confidentiality obligations for anyone with access.",
        },
        {
          kind: "p",
          text: "No system is completely secure. If you believe your interaction with us is no longer secure, write to us immediately.",
        },
        { kind: "h", text: "Personal data breaches" },
        {
          kind: "p",
          text: "If a personal data breach occurs, we will inform the Data Protection Board of India and each affected person without delay, in the manner and within the time required by the DPDP Rules, including a detailed report to the Board within 72 hours of becoming aware of the breach, describing its nature, likely consequences, the measures we have taken and the steps you can take to protect yourself. Where the GDPR applies, we will notify the competent supervisory authority within 72 hours where required. Where the IT Rules or directions of CERT-In require reporting of a cyber security incident, we will report it within the time they specify.",
        },
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      blocks: [
        { kind: "h", text: "Everyone" },
        {
          kind: "p",
          text: "Wherever you live, you can ask us to:",
        },
        {
          kind: "list",
          items: [
            "confirm whether we process your personal data, and give you a summary of it, the processing activities, and the identities of others we have shared it with;",
            "correct, complete or update inaccurate or incomplete personal data;",
            "erase personal data that is no longer needed for its purpose, or that you have withdrawn consent for, unless we must keep it by law;",
            "withdraw any consent you have given, at any time;",
            "stop sending you marketing communications; and",
            "address a grievance about how we have handled your personal data.",
          ],
        },
        { kind: "h", text: "India" },
        {
          kind: "p",
          text: "Under the DPDP Act, you also have the right to nominate another individual to exercise your rights in the event of your death or incapacity. You have the duty, under section 15 of that Act, not to file false or frivolous complaints and not to impersonate anyone when exercising these rights.",
        },
        { kind: "h", text: "EU, EEA, UK and Switzerland" },
        {
          kind: "p",
          text: "You also have the right to restrict processing, to object to processing based on legitimate interests, to receive personal data you provided in a portable format, and not to be subject to a decision based solely on automated processing that produces legal or similarly significant effects. You may lodge a complaint with the data protection authority where you live or work.",
        },
        { kind: "h", text: "United States" },
        {
          kind: "p",
          text: "Depending on your state, you may have the right to know, access, correct and delete personal data, and to opt out of sale, sharing for targeted advertising, and certain profiling. We do not sell or share personal data for targeted advertising, and we do not use sensitive personal information to infer characteristics about you. We will not discriminate against you for exercising any right. You may appeal a decision on your request by replying to our response.",
        },
        { kind: "h", text: "How to exercise your rights" },
        {
          kind: "p",
          text: `Write to ${E.email.privacy}, or use the settings in your account where available. We may ask for information to verify your identity, and will use it only for that purpose. An authorised agent may act for you with written authority. We respond within 30 days, and in every case within 90 days as required by the DPDP Rules, telling you if we need more time and why. Requests are free unless they are manifestly unfounded or excessive.`,
        },
      ],
    },
    {
      id: "children",
      title: "Children",
      blocks: [
        {
          kind: "p",
          text: "Our interactive Services are intended only for people aged 18 and over. Under the DPDP Act, a child is anyone under 18, and processing a child's personal data requires the verifiable consent of a parent or lawful guardian. We do not offer our interactive Services to children and do not knowingly collect their personal data.",
        },
        {
          kind: "p",
          text: `If we learn that we have collected personal data from a person under 18 without verifiable parental consent, we will close any associated account and delete that data promptly. If you are a parent or guardian and believe your child has provided us with personal data, contact ${E.email.privacy}.`,
        },
      ],
    },
    {
      id: "automated",
      title: "Automated processing",
      blocks: [
        {
          kind: "p",
          text: "Our systems process data automatically to generate Output, run Arena matches, compute rankings, detect abuse and enforce rate limits. Arena rankings are computed automatically from match results and are not decisions about you as a person. Where an automated system flags an account for suspension, a person reviews the decision before any permanent action, and you can ask for it to be reconsidered.",
        },
      ],
    },
    {
      id: "links",
      title: "Third-party websites and services",
      blocks: [
        {
          kind: "p",
          text: "The Services link to websites and services we do not operate, such as model repositories, social networks and event platforms. Their privacy practices are their own, and we encourage you to read their policies.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        {
          kind: "p",
          text: "We will update this policy when our practices or the law change, and post the new version here with a new effective date. If a change materially affects how we use personal data you have already given us, we will notify you in advance by email or through the Services and, where the law requires, ask for your consent again. We will not use personal data for a new purpose without telling you first.",
        },
      ],
    },
    {
      id: "contact",
      title: "Grievance Officer and contact",
      blocks: [
        {
          kind: "p",
          text: "For any question, request or complaint about this policy or your personal data, contact our Grievance Officer, who is designated under the DPDP Act, the Information Technology Act, 2000, the IT Rules, 2021 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and who also serves as our contact for data protection matters.",
        },
        {
          kind: "table",
          head: ["Grievance Officer", ""],
          rows: [
            ["Name", E.grievanceOfficer.name],
            ["Organisation", E.legalName],
            ["Email", E.email.grievance],
            ...(E.registeredOffice ? [["Address", E.registeredOffice]] : []),
          ],
        },
        {
          kind: "p",
          text: "We acknowledge grievances within 24 hours and resolve them as quickly as possible, within the time required by Applicable Law and in any case within 90 days. If you are not satisfied with our response, you may complain to the Data Protection Board of India in the manner it prescribes, after first exhausting our grievance process as the DPDP Act requires. If you are in the EU, EEA, UK or Switzerland, you may complain to your local data protection authority at any time.",
        },
      ],
    },
  ],
};