exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const FROM_EMAIL = process.env.FROM_EMAIL;

  let payload;
  try {
    payload = JSON.parse(event.body);
  } catch {
    return { statusCode: 200, body: "OK" };
  }

  const fields =
    payload?.payload_data?.data ||
    payload?.payload_data ||
    payload?.data ||
    payload;

  const nombre = (fields?.nombre || "").trim();
  const email = (fields?.email || "").trim();

  if (!email) {
    return { statusCode: 200, body: "OK" };
  }

  const greeting = nombre ? `Hola ${nombre},` : "Hola,";

  const subject = "Gracias por tu interés";

  const html = `
    <p>${greeting}</p>
    <p>
      Gracias por tu interés 😊<br>
      Antes de enviarte material genérico, prefiero preguntarte algo rápido.
    </p>
    <p><strong>¿Qué te llamó la atención de la resina?</strong></p>
    <p>
      – aprender como hobby<br>
      – hacer cosas para uso personal<br>
      – o la idea de vender más adelante
    </p>
    <p>Con eso puedo mandarte algo que realmente te sirva.</p>
    <p>Un saludo,<br>Jorge</p>
  `;

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      to: email,
      subject,
      html,
    }),
  });

  return { statusCode: 200, body: "OK" };
};
