'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Handshake, Loader2, Users } from 'lucide-react';
import { mentorMatching, type MentorMatchingOutput } from '@/ai/flows/ai-mentor-matching';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';

const formSchema = z.object({
  startupIndustry: z.string().min(2, 'Industry is required.'),
  startupStage: z.string({ required_error: 'Please select a startup stage.' }),
  startupNeeds: z.string().min(5, 'Please describe your needs.'),
  mentorSpecialties: z.string().min(5, 'Please describe desired mentor specialties.'),
});

const startupStages = ['Idea', 'Pre-seed', 'Seed', 'Series A', 'Series B+'];

export default function MentorMatcher() {
  const [match, setMatch] = useState<MentorMatchingOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      startupIndustry: '',
      startupNeeds: '',
      mentorSpecialties: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setMatch(null);
    try {
      const result = await mentorMatching(values);
      setMatch(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to find a mentor match. Please try again.',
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
            <Users className="text-primary" />
            Find a Mentor
          </CardTitle>
          <CardDescription>
            Describe your startup and needs to get a personalized mentor recommendation from our AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="startupIndustry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Startup's Industry</FormLabel>
                    <FormControl><Input placeholder="e.g., HealthTech" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="startupStage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Startup's Stage</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select a stage" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {startupStages.map(stage => <SelectItem key={stage} value={stage}>{stage}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="startupNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What do you need help with?</FormLabel>
                    <FormControl><Input placeholder="e.g., Fundraising, product-market fit" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="mentorSpecialties"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Mentor Specialties</FormLabel>
                    <FormControl><Input placeholder="e.g., Go-to-market strategy" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Matching...</> : 'Find My Mentor'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="min-h-[300px]">
        <CardHeader>
          <CardTitle className="font-headline">Your Mentor Match</CardTitle>
          <CardDescription>Our AI's top recommendation for you will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && <div className="flex justify-center items-center h-40"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
          {match && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-16 w-16"><AvatarFallback>{match.mentorName.charAt(0)}</AvatarFallback></Avatar>
                    <div className="flex-1">
                        <CardTitle className="font-headline">{match.mentorName}</CardTitle>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {match.mentorSpecialties.split(',').map(s => <Badge key={s} variant="secondary">{s.trim()}</Badge>)}
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{match.mentorBio}</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50">
                <CardHeader>
                  <CardTitle className="text-base font-semibold flex items-center gap-2"><Handshake className="h-5 w-5 text-accent"/>Why it's a match</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{match.reasoning}</p>
                </CardContent>
              </Card>
            </div>
          )}
          {!isLoading && !match && <div className="text-center text-muted-foreground py-10"><p>Your perfect mentor is just a click away.</p></div>}
        </CardContent>
      </Card>
    </div>
  );
}
