import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const response = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["amon.victor.develops@gmail.com"],
      reply_to: email,
      subject: `New Portfolio Message from ${name}`,
      html: `
        <h2>New message from your portfolio</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
    })

    if (response.error) {
      console.error("Resend error:", response.error)
      return Response.json(
        { error: "Email service error" },
        { status: 502 }
      )
    }

    return Response.json(
      { success: true, message: "Email sent successfully" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Server error:", error)
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
