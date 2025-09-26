'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { FileText, Loader2, Sparkles } from 'lucide-react';
import { getPitchDeckGuidance, type GetPitchDeckGuidanceOutput } from '@/ai/flows/ai-pitch-deck-guidance';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = z.object({
  pitchDeckSummary: z.string().min(50, 'Please provide a detailed summary (min 50 chars).'),
  startupDetails: z.string().min(20, 'Please describe your startup (min 20 chars).'),
  specificQuestions: z.string().optional(),
});

export default function PitchDeckAdvisor() {
  const [guidance, setGuidance] = useState<GetPitchDeckGuidanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { pitchDeckSummary: '', startupDetails: '', specificQuestions: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGuidance(null);
    try {
      const result = await getPitchDeckGuidance(values);
      setGuidance(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get feedback. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <FileText className="text-primary" />
            Pitch Deck Advisor
          </CardTitle>
          <CardDescription>
            Get AI-powered feedback to improve your pitch deck and attract investors.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="pitchDeckSummary" render={({ field }) => (
                <FormItem><FormLabel>Pitch Deck Summary</FormLabel><FormControl><Textarea placeholder="Summarize each slide of your deck." rows={6} {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="startupDetails" render={({ field }) => (
                <FormItem><FormLabel>Startup Details</FormLabel><FormControl><Input placeholder="Industry, target market, business model" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="specificQuestions" render={({ field }) => (
                <FormItem><FormLabel>Specific Questions (Optional)</FormLabel><FormControl><Textarea placeholder="e.g., Is my market analysis clear enough?" rows={2} {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Getting Feedback...</> : 'Get Feedback'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">AI Feedback & Suggestions</CardTitle>
          <CardDescription>Actionable advice to enhance your pitch.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
          {guidance && (
            <ScrollArea className="h-[450px] pr-4">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold flex items-center gap-2 mb-2"><Sparkles className="h-4 w-4 text-accent" /> Feedback</h3>
                  <p className="text-sm text-muted-foreground bg-card p-3 rounded-md">{guidance.feedback}</p>
                </div>
                <div>
                  <h3 className="font-semibold flex items-center gap-2 mb-2"><Sparkles className="h-4 w-4 text-accent" /> Suggestions</h3>
                  <p className="text-sm text-muted-foreground bg-card p-3 rounded-md">{guidance.suggestions}</p>
                </div>
              </div>
            </ScrollArea>
          )}
          {!isLoading && !guidance && <div className="text-center text-muted-foreground py-20"><p>Your pitch feedback will appear here.</p></div>}
        </CardContent>
      </Card>
    </div>
  );
}
