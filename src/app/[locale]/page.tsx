import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">🤸 ClubCore</span>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link href="/login">
              <Button variant="ghost">{t("auth.login")}</Button>
            </Link>
            <Link href="/register">
              <Button>{t("auth.register")}</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground">
          {t("app.name")}
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
          {t("app.tagline")}
        </p>
        <p className="mx-auto mb-12 max-w-3xl text-lg text-muted-foreground">
          {t("app.description")}
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/register">
            <Button size="lg" className="h-12 px-8">
              {t("auth.register")}
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="h-12 px-8">
            {t("home.learnMore")}
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/50 py-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">{t("home.features")}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📋</span>
                  {t("navigation.sessions")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  {t("home.sessionsDescription")}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🤖</span>
                  {t("navigation.insights")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  {t("home.insightsDescription")}
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">👥</span>
                  {t("navigation.athletes")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  {t("home.athletesDescription")}
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 ClubCore. {t("app.tagline")}</p>
        </div>
      </footer>
    </div>
  );
}
