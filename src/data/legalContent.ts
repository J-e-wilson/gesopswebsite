export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDoc {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
}

/**
 * Standard-form legal boilerplate grounded in GESOPS's real, established facts
 * (regulator, governing act, contact details) — not a substitute for review by
 * qualified legal counsel before this site replaces the live gespensions.com.gh.
 */
export const termsOfUse: LegalDoc = {
  title: 'Terms of Use',
  effectiveDate: '2 September 2026',
  intro:
    'These Terms of Use govern your access to and use of the GESOPS website (the "Site"), operated by the Ghana Education Service Occupational Pension Scheme ("GESOPS", "we", "us", or "our"). By using the Site, you agree to these Terms. If you do not agree, please do not use the Site.',
  sections: [
    {
      heading: '1. About GESOPS',
      paragraphs: [
        'GESOPS is a Tier-2 Occupational Pension Scheme for staff of the Ghana Education Service, registered and regulated by the National Pensions Regulatory Authority (NPRA) under the Pensions Act, 2008 (Act 766), as amended.',
      ],
    },
    {
      heading: '2. Use of the Site',
      paragraphs: [
        'The Site is provided for general information about the Scheme, its governance, and its published reports and forms. It is not financial, tax, or legal advice, and nothing on the Site should be relied upon as a substitute for your official member statement or direct communication with GESOPS.',
        'You agree to use the Site only for lawful purposes and not to attempt to disrupt its operation, interfere with other users, or gain unauthorized access to any system connected to it.',
      ],
    },
    {
      heading: '3. Member Portal and USSD Service',
      paragraphs: [
        'Links to the Member Portal and references to the USSD short code (*733#) connect you to systems operated separately from this Site. Your use of the Member Portal and USSD service is governed by their own applicable terms, and GESOPS is not responsible for the availability of the mobile network or Member Portal infrastructure.',
      ],
    },
    {
      heading: '4. Accuracy of Information',
      paragraphs: [
        'We aim to keep scheme information, reports, and documents on the Site current and correct. Where the Site conflicts with your official member statement, an audited financial report, or direct written communication from GESOPS, the latter takes precedence.',
        'Some pages note where information is still being updated rather than display incomplete or unverified details as if final.',
      ],
    },
    {
      heading: '5. Intellectual Property',
      paragraphs: [
        'The GESOPS name, crest, and the content published on this Site are the property of GESOPS or its licensors, unless otherwise credited. You may view, download, and print material from the Site for personal, non-commercial reference, provided you do not remove any copyright or attribution notice.',
      ],
    },
    {
      heading: '6. Third-Party Links',
      paragraphs: [
        'The Site links to third-party platforms, including our social media channels and partner organizations. We do not control and are not responsible for the content or privacy practices of those external sites.',
      ],
    },
    {
      heading: '7. Limitation of Liability',
      paragraphs: [
        'The Site is provided "as is." To the fullest extent permitted by law, GESOPS is not liable for any loss or damage arising from your use of, or inability to use, the Site, including reliance on information later corrected or updated.',
      ],
    },
    {
      heading: '8. Changes to These Terms',
      paragraphs: [
        'We may update these Terms from time to time to reflect changes to the Site or our obligations. The effective date above indicates when these Terms were last revised.',
      ],
    },
    {
      heading: '9. Governing Law',
      paragraphs: [
        'These Terms are governed by the laws of the Republic of Ghana, including the Pensions Act, 2008 (Act 766), as amended.',
      ],
    },
    {
      heading: '10. Contact Us',
      paragraphs: [
        'Questions about these Terms can be sent to enquiries@gespensions.com.gh, by phone on 059 692 1135, or in writing to GESOPS Trust Building, 1B Sixth Circular Rd, Cantonments, Accra.',
      ],
    },
  ],
};

export const privacyPolicy: LegalDoc = {
  title: 'Privacy Policy',
  effectiveDate: '2 September 2026',
  intro:
    'This Privacy Policy explains how GESOPS collects, uses, and protects information when you use this website. It does not cover information you provide directly to the separately operated Member Portal or USSD service, which maintain their own privacy practices.',
  sections: [
    {
      heading: '1. Information We Collect',
      paragraphs: [
        'If you submit a support ticket through the Site, we collect what you provide in that form: your full name, Staff ID / SSNIT number (optional), the type of enquiry, and your message.',
        'We do not collect information through the Site by any other means. This Site does not use tracking or advertising cookies, and no analytics scripts are embedded in it.',
      ],
    },
    {
      heading: '2. How We Use Your Information',
      paragraphs: [
        'Information submitted through the support form is used solely to respond to your enquiry, locate your member record where relevant, and route your request to the appropriate GESOPS team.',
      ],
    },
    {
      heading: '3. Data Sharing and Disclosure',
      paragraphs: [
        'We do not sell or rent your personal information. We may share it with our fund managers, custodian, and scheme administrator strictly where necessary to resolve your enquiry, or with the National Pensions Regulatory Authority (NPRA) or another authority where required by law.',
      ],
    },
    {
      heading: '4. Data Security',
      paragraphs: [
        'We take reasonable technical and organizational measures to protect information submitted through the Site against unauthorized access, loss, or misuse. No method of transmission over the internet is completely secure, and we cannot guarantee absolute security.',
      ],
    },
    {
      heading: '5. Data Retention',
      paragraphs: [
        'We retain support enquiry information only for as long as necessary to resolve your request and to meet our regulatory record-keeping obligations under applicable pensions legislation.',
      ],
    },
    {
      heading: '6. Your Rights',
      paragraphs: [
        'Under Ghana’s Data Protection Act, 2012 (Act 843), you have the right to request access to, correction of, or deletion of your personal data held by us, subject to our legal and regulatory retention obligations. To exercise these rights, contact us using the details below.',
      ],
    },
    {
      heading: '7. Changes to This Policy',
      paragraphs: [
        'We may update this Privacy Policy from time to time. The effective date above indicates when it was last revised.',
      ],
    },
    {
      heading: '8. Contact Us',
      paragraphs: [
        'For privacy questions or to exercise your data protection rights, contact us at enquiries@gespensions.com.gh, by phone on 059 692 1135, or in writing to GESOPS Trust Building, 1B Sixth Circular Rd, Cantonments, Accra.',
      ],
    },
  ],
};
