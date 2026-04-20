export async function onRequestPost(context) {
  const { request } = context;

  // Read form data
  const formData = await request.formData();
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  // Build email payload for MailChannels
  const mail = {
    personalizations: [
      {
        to: [{ email: "contact@onaizacooks.com" }],
      },
    ],
    from: { email: "no-reply@onaizacooks.com" },
    subject: `New message from ${name}`,
    content: [
      {
        type: "text/plain",
        value: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      },
    ],
  };

  // Send email via MailChannels
  const resp = await fetch("https://api.mailchannels.net/tx/v1/send", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(mail),
  });

  // Handle errors
  if (!resp.ok) {
    return new Response("Failed to send message", { status: 500 });
  }

  // Success
  return new Response("Message sent successfully!", { status: 200 });
}
