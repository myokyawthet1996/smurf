"use client";

import React, { useState, useEffect, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Icons } from "@/components/icons";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { getSecurityAnalysis } from "@/app/actions";
import type { AnalyzeServerSecurityOutput } from "@/ai/flows/analyze-server-security";
import { cn } from "@/lib/utils";

type Server = {
  id: number;
  name: string;
  location: string;
  flag: string;
  ip: string;
  latency: number;
  uptime: number;
  load: number;
};

type IpInfo = {
  ip: string;
  city: string;
  region: string;
  country_name: string;
};

const mockServers: Server[] = [
  { id: 1, name: "USA - New York", location: "USA", flag: "🇺🇸", ip: "198.51.100.1", latency: 45, uptime: 99.8, load: 30 },
  { id: 2, name: "Germany - Frankfurt", location: "Germany", flag: "🇩🇪", ip: "203.0.113.10", latency: 89, uptime: 99.9, load: 65 },
  { id: 3, name: "Japan - Tokyo", location: "Japan", flag: "🇯🇵", ip: "192.0.2.55", latency: 152, uptime: 99.5, load: 80 },
  { id: 4, name: "UK - London", location: "United Kingdom", flag: "🇬🇧", ip: "203.0.113.25", latency: 75, uptime: 98.2, load: 50 },
  { id: 5, name: "Canada - Toronto", location: "Canada", flag: "🇨🇦", ip: "198.51.100.14", latency: 60, uptime: 100, load: 20 },
];

export default function VpnClient() {
  const { toast } = useToast();
  const [ipInfo, setIpInfo] = useState<IpInfo | null>(null);
  const [isLoadingIp, setIsLoadingIp] = useState(true);
  const [connectedServer, setConnectedServer] = useState<Server | null>(null);
  const [connectingServerId, setConnectingServerId] = useState<number | null>(null);

  const [isAnalyzing, startAnalyzingTransition] = useTransition();
  const [analysisResult, setAnalysisResult] = useState<AnalyzeServerSecurityOutput | null>(null);
  const [analyzingServer, setAnalyzingServer] = useState<Server | null>(null);


  useEffect(() => {
    const fetchIp = async () => {
      setIsLoadingIp(true);
      try {
        // First, get the IP address
        const ipResponse = await fetch("https://api.ipify.org?format=json");
        if (!ipResponse.ok) {
          throw new Error('Failed to fetch IP address');
        }
        const { ip } = await ipResponse.json();

        // Then, get the geolocation data for that IP
        try {
          const geoResponse = await fetch(`https://ip-api.com/json/${ip}`);
          if (!geoResponse.ok) {
             throw new Error('Geolocation fetch failed');
          }
          const geoData = await geoResponse.json();
          if (geoData.status === 'success') {
            setIpInfo({
              ip: geoData.query,
              city: geoData.city || 'N/A',
              region: geoData.regionName || 'N/A',
              country_name: geoData.country || 'N/A',
            });
          } else {
            throw new Error('Failed to get location from IP.');
          }
        } catch (geoError) {
          console.error("Failed to fetch geo info:", geoError);
          // If geo fetch fails, at least show the IP
          setIpInfo({ ip: ip, city: 'N/A', region: 'N/A', country_name: 'N/A' });
        }
      } catch (error) {
        console.error("Failed to fetch IP info:", error);
        setIpInfo({ ip: 'Unavailable', city: 'N/A', region: 'N/A', country_name: 'N/A' });
      } finally {
        setIsLoadingIp(false);
      }
    };

    fetchIp();
  }, [connectedServer]);

  const handleConnect = (server: Server) => {
    setConnectingServerId(server.id);
    // Simulate connection delay
    setTimeout(() => {
      setConnectedServer(server);
      setConnectingServerId(null);
      toast({
        title: "Connected!",
        description: `You are now securely connected to ${server.name}.`,
      });
    }, 1500);
  };

  const handleDisconnect = () => {
    const serverName = connectedServer?.name;
    setConnectedServer(null);
    toast({
      title: "Disconnected",
      description: `You have disconnected from ${serverName}.`,
    });
  };

  const handleAnalyze = (server: Server) => {
    setAnalyzingServer(server);
    startAnalyzingTransition(async () => {
      const result = await getSecurityAnalysis(server.name);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: result.error,
        });
        setAnalyzingServer(null);
      } else if (result.data) {
        setAnalysisResult(result.data);
      }
    });
  };

  const getLatencyIcon = (latency: number) => {
    if (latency < 100) return <Icons.SignalHigh className="text-green-500" />;
    if (latency < 200) return <Icons.SignalMedium className="text-yellow-500" />;
    return <Icons.SignalLow className="text-red-500" />;
  };
  
  const getRiskColor = (score: number) => {
    if (score <= 33) return "bg-green-500";
    if (score <= 66) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {connectedServer ? <Icons.Wifi className="text-primary" /> : <Icons.WifiOff className="text-muted-foreground" />}
              Your Connection Status
            </CardTitle>
            <CardDescription>
              {connectedServer
                ? `Connected via ${connectedServer.name}`
                : "You are not connected to a VPN."}
            </CardDescription>
          </div>
          <Badge variant={connectedServer ? "default" : "secondary"} className="text-sm">
            {connectedServer ? "SECURE" : "UNSECURED"}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">IP Address</p>
              {isLoadingIp ? (
                <Skeleton className="h-6 w-36" />
              ) : (
                <p className="text-xl font-bold font-mono">
                  {connectedServer ? connectedServer.ip : ipInfo?.ip}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Location</p>
              {isLoadingIp ? (
                <Skeleton className="h-6 w-48" />
              ) : (
                <p className="text-xl font-bold">
                  {connectedServer
                    ? connectedServer.location
                    : `${ipInfo?.city}, ${ipInfo?.country_name}`}
                </p>
              )}
            </div>
          </div>
        </CardContent>
        {connectedServer && (
          <CardFooter>
             <Button variant="destructive" onClick={handleDisconnect} className="w-full md:w-auto">
              Disconnect
            </Button>
          </CardFooter>
        )}
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Available Servers</CardTitle>
          <CardDescription>
            Choose a server and click connect. Higher load may result in slower
            speeds.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Server</TableHead>
                  <TableHead className="hidden md:table-cell">Latency</TableHead>
                  <TableHead className="hidden md:table-cell">Uptime</TableHead>
                  <TableHead className="hidden sm:table-cell">Load</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockServers.map((server) => (
                  <TableRow key={server.id} className={cn(connectedServer?.id === server.id && "bg-primary/10")}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{server.flag}</span>
                        <div className="font-medium">{server.name}</div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        {getLatencyIcon(server.latency)}
                        <span>{server.latency} ms</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{server.uptime}%</TableCell>
                    <TableCell className="hidden sm:table-cell">
                       <div className="flex items-center gap-2">
                         <Progress value={server.load} className="h-2 w-20" indicatorClassName={getRiskColor(server.load)} />
                         <span>{server.load}%</span>
                       </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleAnalyze(server)}
                          disabled={isAnalyzing}
                        >
                          {isAnalyzing && analyzingServer?.id === server.id ? (
                            <Icons.Loader className="mr-2 h-4 w-4 animate-spin" />
                          ) : (
                            <Icons.Shield className="mr-2 h-4 w-4 text-accent" />
                          )}
                          Analyze
                        </Button>
                        {connectedServer?.id === server.id ? (
                          <Button size="sm" variant="destructive" onClick={handleDisconnect}>
                            Disconnect
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => handleConnect(server)}
                            disabled={!!connectedServer || connectingServerId !== null}
                          >
                            {connectingServerId === server.id ? (
                              <Icons.Loader className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                              <Icons.Zap className="mr-2 h-4 w-4" />
                            )}
                            Connect
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!analysisResult} onOpenChange={() => { setAnalysisResult(null); setAnalyzingServer(null); }}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Icons.Shield className="text-accent" /> Security Analysis: {analyzingServer?.name}
            </DialogTitle>
            <DialogDescription>
              AI-powered security assessment of the selected server.
            </DialogDescription>
          </DialogHeader>
          {analysisResult && (
            <div className="space-y-4 py-4">
              <div>
                <h3 className="font-semibold mb-1">Recommendation</h3>
                <Badge
                  className={cn(
                    "text-sm",
                    analysisResult.recommendation.toLowerCase().includes("not recommend")
                      ? "bg-destructive"
                      : "bg-green-600"
                  )}
                >
                  {analysisResult.recommendation}
                </Badge>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Risk Score: {analysisResult.riskScore}/100</h3>
                <Progress value={analysisResult.riskScore} className="h-3" indicatorClassName={getRiskColor(analysisResult.riskScore)}/>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Security Assessment</h3>
                <p className="text-sm text-muted-foreground bg-secondary p-3 rounded-md">
                  {analysisResult.securityAssessment}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
