export const CONTACT_EMAIL = "contact@rev-claw.com";

export type FormKind = "host" | "help" | "newsletter";

export const FORM_COPY: Record<
  FormKind,
  { title: string; intro: string; subject: string; submit: string; success: string }
> = {
  host: {
    title: "Want a machine in your space?",
    intro:
      "Tell us about the business and the floor space. We follow up by email to see if a Rev Claw machine is a fit.",
    subject: "Rev Claw host request",
    submit: "Send host request",
    success: "Thanks. Your host request is on its way to Rev Claw.",
  },
  help: {
    title: "Need help with a machine?",
    intro:
      "Use this form if a claw machine is stuck, empty, offline, or needs a prize restock. Include the venue so we can find the machine.",
    subject: "Rev Claw machine help",
    submit: "Send help request",
    success: "Thanks. Your help request is on its way to Rev Claw.",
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
