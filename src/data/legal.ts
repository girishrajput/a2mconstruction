/**
 * Legal page copy. These are template policies written for the site build and
 * must be reviewed by the company's counsel before launch.
 */

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type LegalPage = {
  slug: "privacy-policy" | "terms-of-use";
  title: string;
  seo: { title: string; description: string };
  /** "Last updated" line shown under the h1 */
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    seo: {
      title: "Privacy Policy | How A2M Construction Handles Your Data",
      description:
        "A2M Construction Inc.'s privacy policy: what information the contact and application forms collect, how it is used, and how to reach our Encino, CA office.",
    },
    updated: "December 17, 2026",
    intro:
      "This Privacy Policy explains what information A2M Construction Inc. (\"A2M\", \"we\", \"us\") collects through this website, how we use it, and the choices you have. It applies to the forms on this site and to the way our website is delivered to your browser.",
    sections: [
      {
        heading: "Information you provide to us",
        paragraphs: [
          "We collect the information you choose to send us through the quote request, contact and job application forms on this site. Depending on the form, this may include your name, email address, phone number, company or organization, the service or position you are interested in, and the details you write in the message field.",
          "Job applications may also include information about your trade, experience and certifications that you choose to include in the message. Please do not send sensitive personal information, such as Social Security numbers, financial account numbers or medical information, through these forms.",
        ],
      },
      {
        heading: "How we use your information",
        paragraphs: [
          "We use the information you send us to respond to your request: to prepare an estimate, answer a question about a service, schedule a site visit or roof service call, or consider a job application. We may also contact you about your request by phone or email using the details you provided.",
        ],
        list: [
          "Responding to quote requests and questions about our services",
          "Scheduling inspections, site visits and repair work",
          "Reviewing and responding to job applications",
          "Keeping records of communications related to a project or application",
        ],
      },
      {
        heading: "How we share information",
        paragraphs: [
          "We do not sell your personal information. We share it only with service providers that help us operate this website and our business — for example the company that hosts the website or the service that delivers form submissions to our office — and only as needed to respond to your request or to comply with the law.",
        ],
      },
      {
        heading: "Form delivery",
        paragraphs: [
          "Submissions from this website are delivered to our office through a form delivery service so that our team can respond to your request. That service processes the submission on our behalf for this purpose only.",
        ],
      },
      {
        heading: "Cookies, analytics and embedded content",
        paragraphs: [
          "The website itself does not set advertising cookies or run third-party advertising trackers. The map on the Contact page is embedded from Google Maps and is loaded only when you visit that page; Google may set cookies or collect information about your browser when the map loads, subject to Google's own privacy policy.",
          "If analytics are added to the site in the future, this policy will be updated to describe them.",
        ],
      },
      {
        heading: "How long we keep information",
        paragraphs: [
          "We keep form submissions and the related correspondence for as long as needed to handle your request, perform work on your project, satisfy legal and record-keeping obligations, and resolve disputes. Job application information is kept for the period required to consider the application and for our record-keeping obligations.",
        ],
      },
      {
        heading: "Your choices and rights",
        paragraphs: [
          "You may ask us to correct or delete the personal information you have sent us, or to stop contacting you, by calling our office at (818) 995-9459 or writing to A2M Construction Inc., 15760 Ventura Boulevard #700, Encino, CA 91436. We may need to verify your identity before acting on a request, and we may retain certain information where the law requires it.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "This website is served over an encrypted connection. No method of transmission over the Internet is completely secure, so please avoid sending sensitive personal information through these forms.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this Privacy Policy from time to time. The date at the top of this page shows when it was last updated, and any change takes effect when the revised policy is posted on this site.",
        ],
      },
      {
        heading: "Contact us",
        paragraphs: [
          "If you have questions about this Privacy Policy or the information we hold about you, contact A2M Construction Inc. at 15760 Ventura Boulevard #700, Encino, CA 91436, or call the office at (818) 995-9459.",
        ],
      },
    ],
  },
  {
    slug: "terms-of-use",
    title: "Terms of Use",
    seo: {
      title: "Terms of Use | Using the A2M Construction Inc. Website",
      description:
        "Terms of use for the A2M Construction website: acceptable use, intellectual property, informational content, third-party links, liability and governing law.",
    },
    updated: "December 17, 2026",
    intro:
      "These Terms of Use govern your access to and use of the A2M Construction Inc. website located at a2mconstruction.com (the \"Site\"). By using the Site you agree to these terms. If you do not agree, please do not use the Site.",
    sections: [
      {
        heading: "Use of the Site",
        paragraphs: [
          "You may use the Site for lawful purposes only, such as learning about our services, reviewing our projects and news, and contacting us about your project or a job application. You agree not to interfere with the operation of the Site, not to attempt to gain unauthorized access to it, not to use automated tools to submit forms in bulk, and not to use the Site to transmit false, abusive or unlawful material.",
        ],
      },
      {
        heading: "Informational content",
        paragraphs: [
          "The content on this Site — including service descriptions, project case studies, articles and frequently asked questions — is provided for general information only. It does not constitute engineering, legal or construction advice for your specific building, and it is not an offer to perform work at a stated price.",
          "Project descriptions and sample figures are illustrative until a written proposal is issued. Photographs marked as placeholders will be replaced with project photography as it becomes available.",
        ],
      },
      {
        heading: "Estimates and proposals",
        paragraphs: [
          "Submitting a request through the Site does not create a contract. Pricing, scope, schedule and terms for any work are established only in a written proposal or agreement signed by A2M Construction Inc. and the client.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The Site and its content, including text, graphics, logos, page layout and the A2M Construction name and marks, are owned by A2M Construction Inc. or its licensors and are protected by copyright and trademark laws. Website design is by PCHelperTeam and photographs are credited to Soroush Sabzi. You may view, print and download content from the Site for your own internal, non-commercial use, provided you keep all copyright and credit notices intact. Any other use requires our prior written permission.",
        ],
      },
      {
        heading: "Third-party links and services",
        paragraphs: [
          "The Site contains links to third-party websites and embeds a Google Maps map. Those services are provided by their respective owners and are subject to their own terms and privacy policies. We do not control third-party sites and are not responsible for their content or practices.",
        ],
      },
      {
        heading: "Job applications",
        paragraphs: [
          "Submitting an application through the Site does not guarantee employment or an interview. A2M Construction Inc. is an equal opportunity employer. Information you submit is handled as described in our Privacy Policy.",
        ],
      },
      {
        heading: "Disclaimers",
        paragraphs: [
          "The Site is provided \"as is\" and \"as available\" without warranties of any kind, whether express or implied, including warranties of accuracy, completeness, availability, merchantability or fitness for a particular purpose. We do not warrant that the Site will be uninterrupted or free of errors or viruses.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "To the fullest extent permitted by law, A2M Construction Inc. and its officers, employees, contractors and agents will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of profits, data or goodwill, arising from your use of or inability to use the Site, even if we have been advised of the possibility of such damages. Nothing in these terms limits liability that cannot be limited under applicable law.",
        ],
      },
      {
        heading: "Indemnification",
        paragraphs: [
          "You agree to indemnify and hold harmless A2M Construction Inc. and its affiliates from any claims, damages and expenses (including reasonable legal fees) arising from your misuse of the Site or your violation of these terms.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of the State of California, without regard to its conflict-of-law rules. Any dispute that cannot be resolved informally will be brought in the state or federal courts located in Los Angeles County, California, and you consent to the jurisdiction of those courts.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may revise these Terms of Use at any time by posting a revised version on this page. Your continued use of the Site after a change takes effect means you accept the revised terms.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions about these Terms of Use can be directed to A2M Construction Inc., 15760 Ventura Boulevard #700, Encino, CA 91436, or by calling (818) 995-9459.",
        ],
      },
    ],
  },
];

export function getLegalPage(slug: LegalPage["slug"]): LegalPage | undefined {
  return legalPages.find((page) => page.slug === slug);
}
