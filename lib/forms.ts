export const CONTACT_EMAIL = "contact@rev-claw.com";

export type FormKind = "host" | "help" | "newsletter";

export const FORM_COPY: Record<
  FormKind,
  { title: string; intro: string; subject: string; submit: string; success: string }
> = {
  host: {
    title: "Want a machine in your space?",
    intro:
      "Tell us about the business, the floor space, and typical foot traffic. We follow up by email to see if a Rev Claw machine is a fit.",
    subject: "Rev Claw host request",
    submit: "Send host request",
    success: "Thanks. Your host request is on its way to Rev Claw.",
  },
  help: {
    title: "Machine issue or refund request",
    intro:
      "Use this form to report a machine problem or ask for a refund. Refund requests need the purchase details so we can match them to the machine.",
    subject: "Rev Claw machine issue or refund",
    submit: "Send request",
    success: "Thanks. Your request is on its way to Rev Claw.",
  },
  newsletter: {
    title: "Subscribe to the Rev Claw newsletter",
    intro:
      "Get notes on revenue trends across pizza parlors, bowling alleys, and other host venues. This form only signs you up. Issues are not sent automatically yet.",
    subject: "Rev Claw newsletter signup",
    submit: "Subscribe",
    success: "Thanks. You are on the newsletter list.",
  },
};
