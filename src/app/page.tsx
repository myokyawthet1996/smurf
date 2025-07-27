import VpnClient from "@/components/vpn-client";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-accent/20 rounded-full blur-3xl animate-pulse-slow animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline tracking-tight">
            Surf VPN
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Your secure and private gateway to the internet. Connect to one of our
            free servers and browse with confidence.
          </p>
        </header>

        <VpnClient />

        <footer className="text-center mt-12 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Surf VPN. All Rights Reserved.</p>
        </footer>
      </div>
    </main>
  );
}
