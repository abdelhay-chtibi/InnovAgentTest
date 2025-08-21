import { CheckCircle, ArrowLeft, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Message Envoyé - Nous Vous Recontacterons Sous 24h",
  description:
    "Merci pour votre message ! Notre équipe InnovAgency vous recontactera dans les 24 heures pour discuter de votre projet de site web professionnel.",
  robots: {
    index: false,
    follow: true,
  },
}

export default function ContactSuccessPage() {
  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Message Envoyé !</h1>
          <p className="text-xl text-muted-foreground">
            Merci pour votre intérêt. Notre équipe vous recontactera dans les 24 heures.
          </p>
        </div>

        {/* Next Steps */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Prochaines Étapes</CardTitle>
            <CardDescription>Voici ce qui va se passer maintenant</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-semibold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-semibold">Confirmation par email</h3>
                  <p className="text-sm text-muted-foreground">
                    Vous recevrez un email de confirmation dans les prochaines minutes.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-semibold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-semibold">Analyse de votre demande</h3>
                  <p className="text-sm text-muted-foreground">
                    Notre équipe étudie votre projet et prépare une proposition personnalisée.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-semibold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-semibold">Prise de contact</h3>
                  <p className="text-sm text-muted-foreground">
                    Nous vous appelons ou envoyons un email détaillé dans les 24h.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Besoin de nous joindre rapidement ?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" className="flex-1 bg-transparent">
                <Mail className="mr-2 h-4 w-4" />
                contact@innovagency.fr
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <Phone className="mr-2 h-4 w-4" />
                01 23 45 67 89
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center">
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
