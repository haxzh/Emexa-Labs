import { services } from "../../../data/site";

type ContactBody = Record<string, unknown>;

function isRecord(value: unknown): value is ContactBody {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function redactProviderMessage(message: string, values: string[]) {
  const redacted = values
    .filter(Boolean)
    .reduce((result, value) => result.split(value).join("[redacted]"), message);

  return redacted.replace(/\s+/g, " ").trim().slice(0, 240);
}

export async function POST(request: Request) {
  let input: unknown;

  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isRecord(input)) {
    return Response.json({ error: "Request body must be an object." }, { status: 400 });
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  if (
    (input.phone !== undefined && typeof input.phone !== "string") ||
    (input.budget !== undefined && typeof input.budget !== "string")
  ) {
    return Response.json({ error: "Please check the submitted form fields." }, { status: 400 });
  }

  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const service = typeof input.service === "string" ? input.service.trim() : "";
  const budget = typeof input.budget === "string" ? input.budget.trim() : "";
  const details = typeof input.details === "string" ? input.details.trim() : "";
  const selectedService = services.find((item) => item.id === service);

  if (
    !name ||
    !email ||
    !service ||
    !details ||
    name.length > 100 ||
    email.length > 254 ||
    phone.length > 40 ||
    details.length > 5000 ||
    !isEmail(email) ||
    !selectedService ||
    !["", "discuss", "not-specified"].includes(budget)
  ) {
    return Response.json({ error: "Please check the submitted form fields." }, { status: 400 });
  }

  const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY?.trim();
  const privateKeyValue =
    process.env.REACT_APP_EMAILJS_PRIVATE_KEY ||
    process.env.REACT_APP_EMAILJS_Private_KEY;
  const privateKey = privateKeyValue?.trim() || undefined;

  if (!serviceId || !templateId || !publicKey) {
    console.error("EmailJS contact form is missing server configuration.");
    return Response.json(
      {
        code: "CONTACT_NOT_CONFIGURED",
        error: "The contact service is not configured.",
      },
      { status: 503 },
    );
  }

  const budgetLabel =
    budget === "discuss"
      ? "Prefer to discuss"
      : budget === "not-specified"
        ? "Not ready to share"
        : "Not decided";

  try {
    const emailResponse = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          ...(privateKey ? { accessToken: privateKey } : {}),
          template_params: {
            name,
            from_name: name,
            email,
            from_email: email,
            reply_to: email,
            phone,
            service: selectedService.title,
            service_id: service,
            budget: budgetLabel,
            details,
            message: details,
          },
        }),
        cache: "no-store",
      },
    );

    if (!emailResponse.ok) {
      const providerMessage = redactProviderMessage(
        await emailResponse.text(),
        [serviceId, templateId, publicKey, privateKey ?? "", name, email, phone, details],
      );
      console.error("EmailJS rejected a contact message.", {
        status: emailResponse.status,
        providerMessage: providerMessage || "No provider details returned.",
      });

      const forbidden = emailResponse.status === 403;
      const serviceNotFound = /service id not found/i.test(providerMessage);
      return Response.json(
        {
          code: forbidden
            ? "EMAILJS_FORBIDDEN"
            : serviceNotFound
              ? "EMAILJS_SERVICE_NOT_FOUND"
              : "EMAILJS_REJECTED",
          error: forbidden
            ? "EmailJS denied this request. Verify the Public Key, Service ID, Template ID, and allowed origins in EmailJS."
            : serviceNotFound
              ? "EmailJS could not find the configured Service ID. Check that it exactly matches a service in the same account as your API keys."
              : "EmailJS could not accept this message. Check the email service and template configuration.",
        },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("EmailJS contact request failed.", error);
    return Response.json(
      {
        code: "EMAILJS_UNAVAILABLE",
        error: "The contact service is temporarily unavailable.",
      },
      { status: 502 },
    );
  }
}
