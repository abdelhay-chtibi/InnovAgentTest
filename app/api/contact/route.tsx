import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, company, message, projectType } = await request.json()

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Nom, email et message sont requis" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Format d'email invalide" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Send email notification to your team
    // 2. Save to database
    // 3. Send auto-reply to customer
    // 4. Integrate with CRM

    console.log("New contact form submission:", {
      name,
      email,
      phone,
      company,
      message,
      projectType,
      timestamp: new Date().toISOString(),
    })

    // Simulate email sending (replace with actual email service)
    // Example with Resend, SendGrid, or similar service:
    /*
    await emailService.send({
      to: 'contact@innovagency.fr',
      subject: `Nouveau contact: ${name} - ${projectType}`,
      html: `
        <h2>Nouveau message de contact</h2>
        <p><strong>Nom:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Téléphone:</strong> ${phone || 'Non renseigné'}</p>
        <p><strong>Entreprise:</strong> ${company || 'Non renseignée'}</p>
        <p><strong>Type de projet:</strong> ${projectType}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    })
    */

    return NextResponse.json({
      success: true,
      message: "Votre message a été envoyé avec succès. Nous vous recontacterons dans les 24h.",
    })
  } catch (error) {
    console.error("Error processing contact form:", error)
    return NextResponse.json({ error: "Erreur lors de l'envoi du message. Veuillez réessayer." }, { status: 500 })
  }
}
