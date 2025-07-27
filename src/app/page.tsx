import VpnClient from "@/components/vpn-client";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-gray-800 to-blue-900 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent to-background" />
      <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline tracking-tight">
            Smurf Vpn
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Your secure and private gateway to the internet. Connect to one of our
            free servers and browse with confidence.
          </p>
        </header>

        <VpnClient />

        <footer className="text-center mt-12 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Smurf Vpn. All Rights Reserved.</p>
        </footer>
      </div>
    </main>
  );
}