import type { ReactNode } from "react";

export type LegalSection = { heading: string; body: ReactNode };
export type LegalDocument = { title: string; updated: string; intro: string; sections: LegalSection[] };

const list = (items: string[]) => <ul className="list-disc space-y-2 pl-5">{items.map(item => <li key={item}>{item}</li>)}</ul>;

export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  updated: "December 10, 2026",
  intro: "This policy explains what information VYZUN handles, why we use it, and the choices and rights you have.",
  sections: [
    { heading: "Information you provide", body: list([
      "Account and profile details: sign-in email or phone number, username, display name, bio, profile photo, language and preferences.",
      "Content and activity: Reels, posts, comments, reactions, anonymous secrets, replies, chat messages, Aura Cards and support requests.",
      "Optional Secret hint details. These stay hidden unless a recipient unlocks the corresponding hint tier; leave them blank to keep them private.",
      "Verification details you submit. Verification is an identity review and is separate from paid memberships.",
    ]) },
    { heading: "Camera, Aura and AI processing", body: <>
      <p>A live Aura scan starts only after you choose to open the camera. The frame is captured on your device. For a signed-in AI reading, that frame is sent securely to the AI provider and analysed in memory; VYZUN does not save the scan photo. The resulting score and Aura Card are saved to your account.</p>
      <p>VYZUN AI receives the question you send to it, not your unrelated private chats. Aura readings and AI answers are entertainment, not biometric identification, predictions or professional advice.</p>
    </> },
    { heading: "Anonymous secrets and hints", body: <>
      <p>Recipients do not receive the sender identity of an anonymous secret. Sender information is restricted to safety, blocking and abuse-prevention processes.</p>
      <p>Optional hint details may be revealed only through the corresponding unlocked tier. Anonymity does not permit harassment, threats, hate or doxxing.</p>
    </> },
    { heading: "How information is used", body: list([
      "To operate accounts, feeds, chats, scans, creator features and the settings you choose.",
      "To moderate content, prevent spam and fraud, enforce blocks and keep the community safe.",
      "To respond to reports, verification requests and support messages.",
      "To maintain, secure and improve the service. We do not sell your personal information.",
    ]) },
    { heading: "Storage, sharing and retention", body: <>
      <p>Information is processed by the service providers needed to run VYZUN, such as cloud hosting, authentication, storage and AI processing. They receive only the information needed for their role.</p>
      <p>Private media uses access-controlled storage and expiring links. Content remains until you delete it or your account, unless a limited retention period is required for safety, legal obligations, fraud prevention or dispute resolution.</p>
    </> },
    { heading: "Your controls and rights", body: <>
      <p>You can edit your profile and hints, control contact permissions and notifications, export your data, sign out other sessions, reset this device or permanently delete your account in Settings.</p>
      <p>Depending on where you live, you may also have rights to access, correct, export or delete data, and to object to or restrict certain processing. Contact us to exercise a right that is not available in the app.</p>
    </> },
    { heading: "Security and age requirement", body: <>
      <p>VYZUN uses encrypted connections and account-scoped access rules. No online service is perfectly secure, so protect your password and authenticator.</p>
      <p>VYZUN is not intended for children under 13. Contact us if you believe a child under 13 has created an account.</p>
    </> },
    { heading: "Policy updates", body: <p>Meaningful changes will receive a new date and an in-app notice where appropriate. Continued use after an update is subject to the revised policy and applicable law.</p> },
  ],
};

export const TERMS_OF_SERVICE: LegalDocument = {
  title: "Terms of Service",
  updated: "December 10, 2026",
  intro: "By using VYZUN you agree to these terms. Read them with the Privacy Policy and Community Guidelines.",
  sections: [
    { heading: "Eligibility and your account", body: <p>You must be at least 13 and legally able to agree to these terms. If you are under the age of majority, use VYZUN with a parent's or guardian's permission. Keep your sign-in details secure; you are responsible for activity on your account.</p> },
    { heading: "Your content and licence", body: <p>You own your content. You give VYZUN a non-exclusive licence to host, process, moderate and display it to the audience you choose, solely to operate and improve the service. Post only content you have the right to share.</p> },
    { heading: "Acceptable use", body: list([
      "No harassment, bullying, threats, hate, exploitation or sexual content involving minors.",
      "No doxxing, impersonation, scams, spam, malware or deceptive engagement.",
      "No attempts to reveal anonymous senders outside consent-based hint features or to bypass access controls.",
      "No unlawful, infringing or non-consensual intimate content.",
    ]) },
    { heading: "Aura and AI features", body: <p>Aura scans, scores, cards and AI answers are for entertainment. They do not assess identity, attractiveness, health, race, religion or other sensitive traits and are not professional advice.</p> },
    { heading: "Purchases and subscriptions", body: <p>Prices and billing intervals are shown in USD before checkout. A paid feature activates only after verified payment confirmation. Cancel through the payment provider or store used for the purchase. Refunds follow the provider's rules and applicable law. A membership does not grant VYZUN Verified.</p> },
    { heading: "Creator earnings and payouts", body: <p>Creator balances come from settled accounting records, not virtual coins. Earnings may remain pending during fraud checks. Withdrawals require eligibility, a supported payout provider, tax information and any stated threshold. VYZUN does not guarantee creator income.</p> },
    { heading: "Moderation and termination", body: <p>We may remove content, restrict features or suspend accounts that violate these terms or create risk for others. You may stop using VYZUN and delete your account at any time. Provisions that by their nature should survive termination remain in effect.</p> },
    { heading: "Disclaimers and liability", body: <p>The service is provided on an as-available basis to the extent permitted by law. VYZUN does not promise uninterrupted availability, user-generated content accuracy or a particular financial or social outcome. Nothing in these terms excludes rights or liabilities that cannot legally be excluded.</p> },
    { heading: "Changes and contact", body: <p>We may update these terms and will change the date above. For questions, reports or requests, use Settings → Support & Legal or the official support address shown there.</p> },
  ],
};

export const COMMUNITY_GUIDELINES: LegalDocument = {
  title: "Community Guidelines & Safety",
  updated: "December 10, 2026",
  intro: "VYZUN is for expression, connection and creativity without intimidation or abuse. These rules apply to profiles, Secrets, Reels, posts, chats, calls and AI interactions.",
  sections: [
    { heading: "Respect people", body: list([
      "Do not bully, harass, threaten, stalk or encourage self-harm or violence.",
      "Do not use hate speech or attack protected characteristics.",
      "Do not impersonate another person or manipulate someone into sharing private information.",
    ]) },
    { heading: "Protect privacy and consent", body: list([
      "Never publish passwords, addresses, identity documents, private contact details or other doxxing information.",
      "Do not share intimate images without consent. Sexual exploitation and any sexual content involving minors are strictly prohibited.",
      "Anonymous sender identities remain protected except for consent-based hint details and necessary safety enforcement.",
    ]) },
    { heading: "Keep content authentic and legal", body: list([
      "No spam, scams, fake engagement, malware or coordinated manipulation.",
      "Use original content or content you have permission to share, and label sponsored promotions clearly.",
      "Do not evade moderation, blocks, age requirements or account restrictions.",
    ]) },
    { heading: "Aura and chat safety", body: <p>Aura readings are playful entertainment, not facts about a person. Do not use them to shame, diagnose or discriminate. Double-Blind Crush and battle interactions require the relevant consent and never guarantee a match.</p> },
    { heading: "Reporting and enforcement", body: <p>Use Settings → Report a problem or the report control on content, profiles and chats. Include what happened and where. We may remove content, limit distribution, suspend features or disable accounts depending on severity and repeated violations. Urgent offline danger should be reported to local emergency services first.</p> },
    { heading: "Appeals and support", body: <p>If you believe an action was a mistake, contact support with the relevant account and decision details. Do not create replacement accounts to bypass an active restriction.</p> },
  ],
};
