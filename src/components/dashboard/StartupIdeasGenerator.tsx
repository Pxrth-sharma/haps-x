'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Lightbulb, Loader2, Wand2 } from 'lucide-react';
import { generateStartupIdeas, type StartupIdeasOutput } from '@/ai/flows/ai-startup-idea-generator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  interests: z.string().min(5, 'Please enter at least one interest.'),
});

export default function StartupIdeasGenerator() {
  const [ideas, setIdeas] = useState<StartupIdeasOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setIdeas(null);
    try {
      const result = await generateStartupIdeas(values);
      setIdeas(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate ideas. Please try again.',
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
            <Wand2 className="text-primary" />
            Generate Startup Ideas
          </CardTitle>
          <CardDescription>
            Enter your interests, and let our AI brainstorm some potential startup ideas for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Interests</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., sustainable energy, machine learning, pet care, vintage fashion..."
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Ideas'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="min-h-[300px]">
        <CardHeader>
          <CardTitle className="font-headline">Generated Ideas</CardTitle>
          <CardDescription>Your AI-powered startup concepts will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex justify-center items-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {ideas && ideas.ideas.length > 0 && (
            <ul className="space-y-3">
              {ideas.ideas.map((idea, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-md bg-card border">
                  <Lightbulb className="h-5 w-5 mt-1 text-accent flex-shrink-0" />
                  <span>{idea}</span>
                </li>
              ))}
            </ul>
          )}
          {!isLoading && !ideas && (
            <div className="text-center text-muted-foreground py-10">
              <p>Your ideas are waiting.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
