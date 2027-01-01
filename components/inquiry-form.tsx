"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL, FORM_COPY, type FormKind } from "@/lib/forms";

const VENUE_TYPES = [
  "Pizza parlor",
  "Bowling alley",
  "Bar or restaurant",
  "Arcade or family entertainment",
  "Other",
];

const HELP_REQUESTS = ["Machine issue", "Refund request"];

const PAYMENT_METHODS = ["Card", "Cash or coin"];

const HELP_ISSUES = [
  "Machine is stuck or jammed",
  "Machine is empty or needs prizes",
  "Machine is offline or has no power",
  "Payment taken but no play",
  "Something else",
];

type Status = "idle" | "sending" | "sent" | "error";

function mailtoHref(kind: FormKind, fields: Record<string, string>) {
  const copy = FORM_COPY[kind];
  const body = Object.entries(fields)
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
}

export function InquiryForm({ kind }: { kind: FormKind }) {
  const copy = FORM_COPY[kind];
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [venueType, setVenueType] = useState("");
  const [requestType, setRequestType] = useState("");
  const [issue, setIssue] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [fallback, setFallback] = useState("");

  const requiredHint = useMemo(() => {
    if (kind === "newsletter") return "Email is required.";
    return "Name, email, and the details below are required.";
  }, [kind]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("botcheck") ?? "").trim()) {
      setStatus("sent");
      setMessage(copy.success);
      return;
    }

    const fields: Record<string, string> = {
      Form: copy.title,
      Name: String(data.get("name") ?? "").trim(),
      Email: String(data.get("email") ?? "").trim(),
      Phone: String(data.get("phone") ?? "").trim(),
      "Business name": String(data.get("business") ?? "").trim(),
      "Venue type": venueType,
      City: String(data.get("city") ?? "").trim(),
      "Average weekday foot traffic": String(data.get("weekdayTraffic") ?? "").trim(),
      "Average weekend foot traffic": String(data.get("weekendTraffic") ?? "").trim(),
      "Machine or venue": String(data.get("location") ?? "").trim(),
      "Request type": requestType,
      Issue: issue,
      "Amount paid": String(data.get("amount") ?? "").trim(),
      "Payment method": paymentMethod,
      "Last 4 of card": paymentMethod === "Card" ? String(data.get("cardLast4") ?? "").trim() : "",
      "Date of play": String(data.get("playDate") ?? "").trim(),
      "Approximate time": String(data.get("playTime") ?? "").trim(),
      Message: String(data.get("message") ?? "").trim(),
    };

    if (!fields.Email || (kind !== "newsletter" && !fields.Name)) {
      setStatus("error");
      setMessage(requiredHint);
      return;
    }
    if (kind === "host" && (!fields["Business name"] || !venueType || !fields.City)) {
      setStatus("error");
      setMessage("Business name, venue type, and city are required.");
      return;
    }
    if (
      kind === "host" &&
      (!fields["Average weekday foot traffic"] || !fields["Average weekend foot traffic"])
    ) {
      setStatus("error");
      setMessage("Average weekday and weekend foot traffic are required.");
      return;
    }
    if (kind === "help" && (!fields["Machine or venue"] || !requestType)) {
      setStatus("error");
      setMessage("Tell us where the machine is and whether this is a machine issue or a refund request.");
      return;
    }
    if (kind === "help" && requestType === "Machine issue" && !issue) {
      setStatus("error");
      setMessage("Choose what is wrong with the machine.");
      return;
    }
    if (kind === "help" && requestType === "Refund request") {
      if (!fields["Amount paid"] || !paymentMethod || !fields["Date of play"] || !fields["Approximate time"]) {
        setStatus("error");
        setMessage("Refund requests need the amount, payment method, date, and approximate time.");
        return;
      }
      if (paymentMethod === "Card" && !/^\d{4}$/.test(fields["Last 4 of card"])) {
        setStatus("error");
        setMessage("Enter the last 4 digits of the card used for this play.");
        return;
      }
      if (!fields.Message) {
        setStatus("error");
        setMessage("Tell us what happened and why you are asking for a refund.");
        return;
      }
    }

    setFallback(mailtoHref(kind, fields));
    setStatus("sending");
    setMessage("Sending…");

    try {
      const configResponse = await fetch("/api/form-config");
      const config = (await configResponse.json()) as {
        configured?: boolean;
        accessKey?: string | null;
      };

      if (!config.configured || !config.accessKey) {
        throw new Error("missing-key");
      }

      const payload: Record<string, string | boolean> = {
        access_key: config.accessKey,
        subject: copy.subject,
        from_name: "Rev Claw website",
        email: fields.Email,
        botcheck: false,
      };
      for (const [label, value] of Object.entries(fields)) {
        if (value) payload[label] = value;
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
        body?: { message?: string };
      };

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || result.body?.message || "not delivered");
      }

      form.reset();
      setVenueType("");
      setRequestType("");
      setIssue("");
      setPaymentMethod("");
      setStatus("sent");
      setMessage(copy.success);
    } catch (error) {
      setStatus("error");
      if (error instanceof Error && error.message === "missing-key") {
        setMessage(
          "Email delivery is not connected yet. You can still send this request by email.",
        );
      } else {
        setMessage(
          "The form did not go through, so nothing was delivered yet. You can email the request instead, or try again.",
        );
      }
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {kind !== "newsletter" ? (
        <Field label="Your name" htmlFor="name">
          <Input id="name" name="name" required autoComplete="name" className="h-11 bg-cream" />
        </Field>
      ) : (
        <Field label="Your name" htmlFor="name">
          <Input id="name" name="name" autoComplete="name" className="h-11 bg-cream" />
        </Field>
      )}

      <Field label="Email" htmlFor="email">
        <Input id="email" name="email" type="email" required autoComplete="email" className="h-11 bg-cream" />
      </Field>

      {kind !== "newsletter" ? (
        <Field label="Phone" htmlFor="phone">
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className="h-11 bg-cream" />
        </Field>
      ) : null}

      {kind === "host" || kind === "newsletter" ? (
        <Field label="Venue type" htmlFor="venue-type">
          <Select value={venueType} onValueChange={(value) => setVenueType(value ?? "")}>
            <SelectTrigger id="venue-type" className="h-11 w-full bg-cream data-[size=default]:h-11">
              <SelectValue placeholder="Choose a venue type" />
            </SelectTrigger>
            <SelectContent>
              {VENUE_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      ) : null}

      {kind === "host" ? (
        <>
          <Field label="Business name" htmlFor="business">
            <Input id="business" name="business" required className="h-11 bg-cream" />
          </Field>
          <Field label="City" htmlFor="city">
            <Input id="city" name="city" required autoComplete="address-level2" className="h-11 bg-cream" />
          </Field>
          <Field label="Average weekday foot traffic" htmlFor="weekday-traffic">
            <Input
              id="weekday-traffic"
              name="weekdayTraffic"
              required
              placeholder="People on a typical weekday"
              className="h-11 bg-cream"
            />
          </Field>
          <Field label="Average weekend foot traffic" htmlFor="weekend-traffic">
            <Input
              id="weekend-traffic"
              name="weekendTraffic"
              required
              placeholder="People on a typical weekend day"
              className="h-11 bg-cream"
            />
          </Field>
        </>
      ) : null}

      {kind === "help" ? (
        <>
          <Field label="Venue or machine location" htmlFor="location">
            <Input
              id="location"
              name="location"
              required
              placeholder="Business name and city"
              className="h-11 bg-cream"
            />
          </Field>
          <Field label="What do you need help with?" htmlFor="request-type">
            <Select
              value={requestType}
              onValueChange={(value) => {
                setRequestType(value ?? "");
                setIssue("");
                setPaymentMethod("");
              }}
            >
              <SelectTrigger id="request-type" className="h-11 w-full bg-cream data-[size=default]:h-11">
                <SelectValue placeholder="Choose a machine issue or a refund" />
              </SelectTrigger>
              <SelectContent>
                {HELP_REQUESTS.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          {requestType === "Machine issue" ? (
            <Field label="What is wrong with the machine?" htmlFor="issue">
              <Select value={issue} onValueChange={(value) => setIssue(value ?? "")}>
                <SelectTrigger id="issue" className="h-11 w-full bg-cream data-[size=default]:h-11">
                  <SelectValue placeholder="Choose an issue" />
                </SelectTrigger>
                <SelectContent>
                  {HELP_ISSUES.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          ) : null}
          {requestType === "Refund request" ? (
            <>
              <p className="text-sm">
                We match refund requests to the play. Card purchases can be checked with the last 4 digits. Cash or coin plays cannot, so include the date and time.
              </p>
              <Field label="Amount paid" htmlFor="amount">
                <Input id="amount" name="amount" inputMode="decimal" required placeholder="For example, 2.00" className="h-11 bg-cream" />
              </Field>
              <Field label="How did you pay?" htmlFor="payment-method">
                <Select value={paymentMethod} onValueChange={(value) => setPaymentMethod(value ?? "")}>
                  <SelectTrigger id="payment-method" className="h-11 w-full bg-cream data-[size=default]:h-11">
                    <SelectValue placeholder="Choose card, or cash or coin" />
                  </SelectTrigger>
                  <SelectContent>
                    {PAYMENT_METHODS.map((method) => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              {paymentMethod === "Card" ? (
                <Field label="Last 4 digits of the card" htmlFor="card-last4">
                  <Input
                    id="card-last4"
                    name="cardLast4"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={4}
                    required
                    placeholder="1234"
                    className="h-11 bg-cream"
                    onChange={(event) => {
                      event.currentTarget.value = event.currentTarget.value.replace(/\D/g, "").slice(0, 4);
                    }}
                  />
                </Field>
              ) : null}
              <Field label="Date of play" htmlFor="play-date">
                <Input id="play-date" name="playDate" type="date" required className="h-11 bg-cream" />
              </Field>
              <Field label="Approximate time" htmlFor="play-time">
                <Input id="play-time" name="playTime" type="time" required className="h-11 bg-cream" />
              </Field>
            </>
          ) : null}
        </>
      ) : null}

      {kind !== "newsletter" ? (
        <Field
          label={
            kind === "help"
              ? requestType === "Refund request"
                ? "What happened, and why are you asking for a refund?"
                : "What happened?"
              : "Anything else we should know?"
          }
          htmlFor="message"
        >
          <Textarea id="message" name="message" rows={5} className="bg-cream" />
        </Field>
      ) : null}

      <Button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="h-12 rounded-full px-6 text-base font-semibold"
      >
        {status === "sending" ? "Sending…" : copy.submit}
      </Button>

      {message ? (
        <p
          role="status"
          className={status === "error" ? "text-[#9b2c2c]" : "text-blue-dark"}
        >
          {message}{" "}
          {status === "error" && fallback ? (
            <a href={fallback} className="font-semibold underline underline-offset-4">
              Email this request to {CONTACT_EMAIL}
            </a>
          ) : null}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
