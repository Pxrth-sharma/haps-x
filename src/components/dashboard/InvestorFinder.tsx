'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Handshake, Loader2, Star } from 'lucide-react';
import { getAIInvestorRecommendations, type AIInvestorRecommendationsOutput } from '@/ai/flows/ai-investor-recommendations';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = z.object({
  startupIndustry: z.string().min(2, 'Industry is required.'),
  startupStage: z.string({ required_error: 'Please select a startup stage.' }),
  startupDescription: z.string().min(20, 'Please provide a brief description.').max(500),
});

const startupStages = ['Idea', 'Pre-seed', 'Seed', 'Series A', 'Series B+'];

export default function InvestorFinder() {
  const [recommendations, setRecommendations] = useState<AIInvestorRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { startupIndustry: '', startupDescription: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    try {
      const result = await getAIInvestorRecommendations(values);
      setRecommendations(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to find investors. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const getLikelihoodBadge = (likelihood: string) => {
    switch (likelihood.toLowerCase()) {
      case 'high': return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">High</Badge>;
      case 'medium': return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Medium</Badge>;
      case 'low': return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Low</Badge>;
      default: return <Badge variant="secondary">{likelihood}</Badge>;
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Handshake className="text-primary" />
            Discover Investors
          </CardTitle>
          <CardDescription>
            Tell us about your startup to get a list of potential investors, ranked by likelihood.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="startupIndustry" render={({ field }) => (
                <FormItem><FormLabel>Industry</FormLabel><FormControl><Input placeholder="e.g., SaaS, FinTech" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="startupStage" render={({ field }) => (
                <FormItem><FormLabel>Stage</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a stage" /></SelectTrigger></FormControl><SelectContent>{startupStages.map(stage => <SelectItem key={stage} value={stage}>{stage}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="startupDescription" render={({ field }) => (
                <FormItem><FormLabel>Startup Description</FormLabel><FormControl><Textarea placeholder="Describe your mission, product, and target market." rows={4} {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : 'Find Investors'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Investor Recommendations</CardTitle>
          <CardDescription>AI-curated investors best suited for your startup.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
          {recommendations && recommendations.investorRecommendations.length > 0 && (
            <ScrollArea className="h-[450px] pr-4">
              <div className="space-y-4">
                {recommendations.investorRecommendations.map((rec, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle className="font-headline text-lg">{rec.name}</CardTitle>
                        {getLikelihoodBadge(rec.likelihoodToInvest)}
                      </div>
                      <CardDescription>{rec.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-muted-foreground flex items-start gap-2"><Star className="w-3 h-3 mt-0.5 flex-shrink-0 text-accent" /><span><strong>Reasoning:</strong> {rec.reason}</span></p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          )}
          {!isLoading && !recommendations && <div className="text-center text-muted-foreground py-20"><p>Potential investors await your details.</p></div>}
        </CardContent>
      </Card>
    </div>
  );
}
