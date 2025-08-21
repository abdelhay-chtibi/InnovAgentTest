import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle,
  Globe,
  Palette,
  Search,
  MapPin,
  FileText,
  Shield,
  Users,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react"
import { CheckoutButton } from "@/components/checkout-button"
import { ContactForm } from "@/components/contact-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "InnovAgency - Création de Sites Web Professionnels en 7 Jours | Pack Complet 497€",
  description:
    "🚀 Pack digital complet pour petites entreprises : Site vitrine professionnel + Logo unique + SEO + Google Business + RGPD. Livraison garantie en 7 jours. Devis gratuit !",
  keywords: [
    "création site web professionnel",
    "agence web Paris",
    "site vitrine entreprise",
    "logo professionnel",
    "référencement SEO",
    "Google Business Profile",
    "pack digital complet",
    "site web 7 jours",
    "petites entreprises",
    "entrepreneurs",
    "497 euros",
  ],
  openGraph: {
    title: "InnovAgency - Sites Web Professionnels en 7 Jours | Pack 497€",
    description:
      "🚀 Pack digital complet : Site + Logo + SEO + Google Business. Livraison garantie en 7 jours pour petites entreprises et entrepreneurs.",
    images: [
      {
        url: "/og-homepage.png",
        width: 1200,
        height: 630,
        alt: "InnovAgency - Pack Digital Complet pour Entreprises",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold text-foreground">InnovAgency</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#process" className="text-muted-foreground hover:text-foreground transition-colors">
              Processus
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Tarifs
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </nav>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Commencer</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-6 bg-accent/10 text-accent border-accent/20">
            Solution Clé en Main
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Votre Site Web Professionnel
            <span className="text-accent block">En 7 Jours</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Pack digital complet pour petites entreprises et entrepreneurs : site vitrine, logo professionnel, SEO, et
            bien plus. Tout inclus, prêt à l'emploi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <CheckoutButton
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
            >
              Découvrir le Pack - 497€
            </CheckoutButton>
            <Button variant="outline" size="lg" className="px-8 py-3 text-lg bg-transparent">
              Voir nos Réalisations
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span>Livraison garantie en 7 jours</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span>Support inclus 3 mois</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span>Satisfaction garantie</span>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Pack Digital Complet - Tout Inclus</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Une solution complète pour établir votre présence digitale professionnelle. Chaque élément est
              soigneusement conçu pour maximiser votre impact en ligne.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Main Package */}
            <Card className="border-2 border-accent/20 bg-accent/5 hover:shadow-xl transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="h-8 w-8 text-accent" />
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    Principal
                  </Badge>
                </div>
                <CardTitle className="text-2xl">Site Vitrine Professionnel</CardTitle>
                <CardDescription className="text-lg">
                  Site web responsive de 3 à 5 pages, optimisé pour tous les appareils
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Design moderne et professionnel sur mesure</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Pages : Accueil, À propos, Services, Contact + 1 au choix</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Responsive design (mobile, tablette, desktop)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Hébergement sécurisé inclus 1 an</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Nom de domaine inclus 1 an</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Branding Package */}
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-4">
                  <Palette className="h-8 w-8 text-accent" />
                  <Badge variant="outline">Identité</Badge>
                </div>
                <CardTitle className="text-2xl">Logo & Identité Visuelle</CardTitle>
                <CardDescription className="text-lg">
                  Création d'une identité visuelle forte et mémorable
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Logo professionnel unique et original</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>3 propositions de design au choix</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Fichiers haute résolution (PNG, SVG, PDF)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Palette de couleurs personnalisée</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span>Guide d'utilisation inclus</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Additional Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center pb-4">
                <Search className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">Référencement SEO</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>Optimisation technique</li>
                  <li>Mots-clés stratégiques</li>
                  <li>Balises meta optimisées</li>
                  <li>Sitemap XML</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center pb-4">
                <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">Google Business</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>Création de la fiche</li>
                  <li>Optimisation complète</li>
                  <li>Photos professionnelles</li>
                  <li>Gestion des avis</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center pb-4">
                <FileText className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">Pages Jaunes</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>Inscription annuaire</li>
                  <li>Fiche optimisée</li>
                  <li>Catégories pertinentes</li>
                  <li>Visibilité locale</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center pb-4">
                <Shield className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-lg">Conformité RGPD</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>Mentions légales</li>
                  <li>Politique de confidentialité</li>
                  <li>Cookies conformes</li>
                  <li>CGV personnalisées</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-4 bg-muted">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Notre Processus en 5 Étapes</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Un processus rodé et transparent pour vous livrer votre site web professionnel en seulement 7 jours
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                  1
                </div>
              </div>
              <Card className="flex-1 border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Users className="h-6 w-6 text-accent" />
                    <CardTitle>Consultation & Brief</CardTitle>
                    <Badge variant="outline">Jour 1</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Entretien personnalisé pour comprendre vos besoins, votre secteur d'activité et vos objectifs. Nous
                    définissons ensemble le contenu, le style et les fonctionnalités de votre site.
                  </p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Analyse de votre activité et concurrence</li>
                    <li>• Définition de votre identité visuelle</li>
                    <li>• Collecte des contenus et images</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                  2
                </div>
              </div>
              <Card className="flex-1 border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Palette className="h-6 w-6 text-accent" />
                    <CardTitle>Design & Logo</CardTitle>
                    <Badge variant="outline">Jours 2-3</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Création de votre logo et maquette du site web. Nous vous présentons 3 propositions de design pour
                    que vous puissiez choisir celle qui vous correspond le mieux.
                  </p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• 3 propositions de logo professionnel</li>
                    <li>• Maquette complète du site web</li>
                    <li>• Révisions incluses jusqu'à validation</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                  3
                </div>
              </div>
              <Card className="flex-1 border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Globe className="h-6 w-6 text-accent" />
                    <CardTitle>Développement</CardTitle>
                    <Badge variant="outline">Jours 4-5</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Développement de votre site web avec les dernières technologies. Optimisation pour tous les
                    appareils et intégration de toutes les fonctionnalités demandées.
                  </p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Code propre et optimisé</li>
                    <li>• Responsive design garanti</li>
                    <li>• Intégration des contenus</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                  4
                </div>
              </div>
              <Card className="flex-1 border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Search className="h-6 w-6 text-accent" />
                    <CardTitle>SEO & Référencement</CardTitle>
                    <Badge variant="outline">Jour 6</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Optimisation complète pour les moteurs de recherche et création de vos fiches Google Business et
                    Pages Jaunes pour maximiser votre visibilité locale.
                  </p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Optimisation SEO technique</li>
                    <li>• Création Google Business Profile</li>
                    <li>• Inscription Pages Jaunes</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                  5
                </div>
              </div>
              <Card className="flex-1 border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-accent" />
                    <CardTitle>Livraison & Formation</CardTitle>
                    <Badge variant="outline">Jour 7</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Mise en ligne de votre site web et formation personnalisée pour que vous puissiez gérer votre site
                    en autonomie. Support inclus pendant 3 mois.
                  </p>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Mise en ligne et tests finaux</li>
                    <li>• Formation à la gestion du site</li>
                    <li>• Support technique 3 mois inclus</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">Un Prix Fixe, Tout Inclus</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Pas de surprises, pas de frais cachés. Un tarif transparent pour un service complet.
          </p>

          <Card className="max-w-lg mx-auto border-2 border-accent/20 bg-accent/5">
            <CardHeader className="text-center pb-4">
              <Badge variant="secondary" className="bg-accent text-accent-foreground mb-4 mx-auto">
                Pack Complet
              </Badge>
              <CardTitle className="text-3xl mb-2">497€</CardTitle>
              <CardDescription className="text-lg">Paiement unique, tout inclus</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Site web professionnel 3-5 pages</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Logo professionnel unique</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Référencement SEO de base</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Fiche Google Business</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Inscription Pages Jaunes</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Conformité RGPD complète</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Hébergement + domaine 1 an</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Support 3 mois inclus</span>
                </li>
              </ul>
              <CheckoutButton
                size="lg"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-3"
              >
                Commander Maintenant
              </CheckoutButton>
              <p className="text-sm text-muted-foreground mt-4">Paiement sécurisé par carte bancaire</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-muted">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Contactez-Nous</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Prêt à démarrer votre projet ? Parlons-en ! Notre équipe vous accompagne de A à Z.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <MessageSquare className="h-6 w-6 text-accent" />
                    Pourquoi Nous Choisir ?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Réponse garantie sous 24h</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Consultation gratuite et sans engagement</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Devis personnalisé selon vos besoins</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>Accompagnement complet de A à Z</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Autres Moyens de Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-muted-foreground">contact@innovagency.fr</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-semibold">Téléphone</p>
                      <p className="text-muted-foreground">01 23 45 67 89</p>
                      <p className="text-sm text-muted-foreground">Lun-Ven 9h-18h</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <h3 className="font-semibold text-accent mb-2">Consultation Gratuite</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Discutons de votre projet lors d'un appel de 30 minutes, sans engagement.
                    </p>
                    <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
                      Réserver un créneau
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="h-6 w-6" />
                <span className="text-xl font-bold">InnovAgency</span>
              </div>
              <p className="text-primary-foreground/80">
                Votre partenaire digital pour une présence web professionnelle
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Création de sites web</li>
                <li>Design de logos</li>
                <li>Référencement SEO</li>
                <li>Google Business</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Centre d'aide</li>
                <li>Contact</li>
                <li>FAQ</li>
                <li>Garanties</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Légal</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Mentions légales</li>
                <li>CGV</li>
                <li>Politique de confidentialité</li>
                <li>RGPD</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80">
            <p>&copy; 2025 InnovAgency. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
