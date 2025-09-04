import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const { nombre, telefono, direccion, correo, mensaje } = req.body;

    // 🔑 Configuración SMTP (ejemplo con Gmail)
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // tu correo
        pass: process.env.EMAIL_PASS, // tu contraseña o app password
      },
    });

    const mailOptions = {
      from: correo,
      to: "cristianrosario30092000@gmail.com", // 📩 tu correo de destino
      subject: "Nueva cita desde la página web",
      text: `
        Has recibido una nueva cita:

        Nombre: ${nombre}
        Teléfono: ${telefono}
        Dirección: ${direccion}
        Correo: ${correo}
        Mensaje: ${mensaje}
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ ok: true, mensaje: "✅ Tu cita fue enviada con éxito." });
  } catch (error) {
    console.error("Error enviando correo:", error);
    res.status(500).json({ ok: false, mensaje: "❌ Error al enviar el formulario." });
  }
}
