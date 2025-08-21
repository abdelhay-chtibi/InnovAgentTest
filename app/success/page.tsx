import { Suspense } from "react"
import { CheckCircle, Mail, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Paiement Confirmé - Votre Projet Démarre Maintenant",
  description:
    "Félicitations ! Votre commande du Pack Digital Complet InnovAgency a été confirmée. Notre équipe va commencer à travailler sur votre projet dès maintenant.",
  robots: {
    index: false,
    follow: true,
  },
}

function SuccessContent() {
  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Paiement Confirmé !</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Félicitations ! Votre commande a été validée avec succès. Nous allons commencer à travailler sur votre
            projet dès maintenant.
          </p>
        </div>

        {/* Order Summary */}
        <Card className="mb-8 border-green-200 bg-green-50/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Votre Commande</CardTitle>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Confirmée
              </Badge>
            </div>
            <CardDescription>Pack Digital Complet InnovAgency</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Inclus dans votre pack :</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Site web professionnel 3-5 pages
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Logo professionnel unique
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Référencement SEO de base
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Fiche Google Business
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Inscription Pages Jaunes
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Conformité RGPD complète
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Détails :</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Pack Digital Complet</span>
                    <span className="font-semibold">497,00 €</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TVA (20%)</span>
                    <span>82,83 €</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>497,00 € TTC</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <Mail className="h-8 w-8 text-accent mb-2" />
              <CardTitle className="text-lg">Étape 1</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Vous allez recevoir un email de confirmation avec tous les détails de votre commande dans les prochaines
                minutes.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Calendar className="h-8 w-8 text-accent mb-2" />
              <CardTitle className="text-lg">Étape 2</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Notre équipe vous contactera dans les 24h pour planifier votre consultation et brief initial.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CheckCircle className="h-8 w-8 text-accent mb-2" />
              <CardTitle className="text-lg">Étape 3</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Votre site web sera livré en 7 jours maximum, avec formation et support inclus.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        <Card className="text-center">
          <CardHeader>
            <CardTitle>Une Question ?</CardTitle>
            <CardDescription>Notre équipe est là pour vous accompagner tout au long du processus</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline">
                <Mail className="mr-2 h-4 w-4" />
                contact@innovagency.fr
              </Button>
              <Button variant="outline">📞 01 23 45 67 89</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <SuccessContent />
    </Suspense>
  )
}
