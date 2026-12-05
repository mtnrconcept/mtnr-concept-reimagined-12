
import { useEffect, useState } from 'react';
import Footer from "@/components/Footer";
import { StudioPageIntro } from "@/components/StudioEditorial";
import { studioEmail } from "@/lib/studio-brand";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock, Headphones, MessageSquare, User, ChevronRight, ChevronLeft } from "lucide-react";

const bookingFormSchema = z.object({
  // Informations personnelles
  blaze: z.string().max(120).min(2, {
    message: "Votre blaze doit contenir au moins 2 caractères."
  }),
  email: z.string().email({
    message: "Adresse email invalide."
  }),
  // Informations du projet
  service: z.string({
    required_error: "Veuillez sélectionner un type de prestation."
  }),
  duration: z.number().min(1, {
    message: "Veuillez indiquer une durée approximative."
  }),
  description: z.string().max(1200, { message: "Maximum 1 200 caractères." }).min(10, {
    message: "Veuillez ajouter une description d'au moins 10 caractères."
  }),
  // Options supplémentaires
  trackCount: z.number().optional(),
  additionalServices: z.array(z.string()).default([]),
  urgentDelivery: z.boolean().default(false),
  extraRevisions: z.boolean().default(false)
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export default function Book() {
  const [draftOpened, setDraftOpened] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeTab, setActiveTab] = useState("infos");

  // Valeurs par défaut du formulaire
  const defaultValues: Partial<BookingFormValues> = {
    blaze: "",
    email: "",
    duration: 60,
    description: "",
    trackCount: 1,
    additionalServices: [],
    urgentDelivery: false,
    extraRevisions: false
  };

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues
  });

  const watchService = form.watch("service");

  function onSubmit(data: BookingFormValues) {
    const services: Record<string, string> = { recording: "Enregistrement studio", mixage: "Mixage", mastering: "Mastering", production: "Production musicale", beatmaking: "Beatmaking", location: "Location du studio" };
    const service = services[data.service] ?? data.service;
    const body = [
      `Blaze : ${data.blaze}`, `Adresse e-mail : ${data.email}`,
      `Prestation : ${service}`, `Durée estimée : ${data.duration} minutes`,
      data.service === "recording" && data.trackCount ? `Morceaux : ${data.trackCount}` : "",
      data.additionalServices.length ? `Options : ${data.additionalServices.join(", ")}` : "",
      data.urgentDelivery ? "Livraison urgente souhaitée" : "",
      data.extraRevisions ? "Révisions supplémentaires souhaitées" : "",
      "", data.description,
    ].join("\n");
    setDraftOpened(true);
    window.location.href = `mailto:${studioEmail}?subject=${encodeURIComponent("Demande de session MTNR Studio")}&body=${encodeURIComponent(body)}`;
  }

  async function handleNextStep() {
    if (await form.trigger(["blaze", "email", "service"], { shouldFocus: true })) setActiveTab("details");
  }

  return <div className="studio-site studio-inner">
    <main id="main-content" tabIndex={-1}>
      <StudioPageIntro number="04" label="La Cave / Sessions" title="Ta prochaine prise." image="/media/cave-staircase.webp">
        <p>Décris ta session ou ta prestation. Le studio pourra te répondre sur les disponibilités.</p>
      </StudioPageIntro>
      <div className="studio-width studio-inner__body studio-book__body">
        <div className="studio-panel">
          <h2 className="studio-subhead">Prépare ta demande.</h2>
          <p className="studio-form-note mb-5">Deux étapes pour préparer ton e-mail. Aucune réservation n’est confirmée par ce formulaire.</p>
            <Tabs value={activeTab} onValueChange={value => { if (value === "infos") setActiveTab(value); else void handleNextStep(); }} className="w-full">
              <TabsList className="grid grid-cols-2 w-full mb-8 bg-black/50 border border-yellow-400/30">
                <TabsTrigger value="infos" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                  01 / Informations
                </TabsTrigger>
                <TabsTrigger value="details" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                  02 / Ton projet
                </TabsTrigger>
              </TabsList>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <TabsContent value="infos" className="mt-0">
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="blaze" render={({ field }) => 
                          <FormItem>
                            <FormLabel className="text-yellow-400 flex items-center gap-2">
                              <User className="h-4 w-4" /> Votre blaze
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Nom d'artiste ou pseudo" autoComplete="nickname" maxLength={120} {...field} className="bg-transparent border-yellow-400/50 focus:border-yellow-400 text-white" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        } />
                        
                        <FormField control={form.control} name="email" render={({ field }) => 
                          <FormItem>
                            <FormLabel className="text-yellow-400 flex items-center gap-2">
                              Email
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="email@exemple.com" type="email" autoComplete="email" maxLength={254} {...field} className="bg-transparent border-yellow-400/50 focus:border-yellow-400 text-white" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        } />
                      </div>
                      
                      <FormField control={form.control} name="service" render={({ field }) => 
                        <FormItem>
                          <FormLabel className="text-yellow-400 flex items-center gap-2">
                            <Headphones className="h-4 w-4" /> Type de prestation
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-transparent border-yellow-400/50 text-white focus:border-yellow-400">
                                <SelectValue placeholder="Sélectionnez une prestation" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-black/90 border-yellow-400/50 text-white">
                              <SelectItem value="recording">Enregistrement studio</SelectItem>
                              <SelectItem value="mixage">Mixage</SelectItem>
                              <SelectItem value="mastering">Mastering</SelectItem>
                              <SelectItem value="production">Production musicale</SelectItem>
                              <SelectItem value="beatmaking">Beatmaking</SelectItem>
                              <SelectItem value="location">Location du studio</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      } />
                      
                      <div className="pt-4">
                        <Button type="button" onClick={handleNextStep} className="w-full relative overflow-hidden group hover:text-black font-black tracking-wider py-6 text-lg flex items-center justify-center gap-2">
                          <span className="absolute inset-0 bg-[#D2FF3F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-0"></span>
                          <span className="relative z-10">Étape suivante</span> <ChevronRight className="h-5 w-5 relative z-10" />
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="details" className="mt-0">
                    <div className="space-y-6">
                      {watchService === "recording" && 
                        <FormField control={form.control} name="trackCount" render={({ field }) => 
                          <FormItem>
                            <FormLabel className="text-yellow-400 flex items-center gap-2">
                              <span>Nombre de morceaux à enregistrer</span>
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                min="1" 
                                {...field} 
                                onChange={e => field.onChange(parseInt(e.target.value) || 1)} 
                                className="bg-transparent border-yellow-400/50 focus:border-yellow-400 text-white" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        } />
                      }
                      
                      <FormField 
                        control={form.control} 
                        name="duration" 
                        render={({ field: { value, onChange, ...fieldProps } }) => 
                          <FormItem>
                            <FormLabel className="text-yellow-400 flex items-center gap-2">
                              <Clock className="h-4 w-4" /> Durée estimée (minutes)
                            </FormLabel>
                            <div className="space-y-2">
                              <div className="flex items-center gap-4">
                                <FormControl className="flex-1">
                                  <Slider 
                                    min={30} 
                                    max={240} 
                                    step={15} 
                                    value={[value || 60]} 
                                    onValueChange={vals => onChange(vals[0])} 
                                    className="py-4" 
                                    {...fieldProps} 
                                  />
                                </FormControl>
                                <span className="w-16 text-center font-mono bg-black/30 py-1 px-2 rounded border border-yellow-400/30">
                                  {value || 60}m
                                </span>
                              </div>
                            </div>
                            <FormMessage />
                          </FormItem>
                        } 
                      />
                      
                      <FormField 
                        control={form.control} 
                        name="additionalServices" 
                        render={() => 
                          <FormItem>
                            <div className="mb-4">
                              <FormLabel className="text-yellow-400 flex items-center gap-2">Services supplémentaires</FormLabel>
                              <FormDescription className="text-gray-400 text-sm">
                                Sélectionnez les services additionnels dont vous avez besoin
                              </FormDescription>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {watchService !== "mixage" && 
                                <FormField 
                                  control={form.control} 
                                  name="additionalServices" 
                                  render={({ field }) => 
                                    <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox 
                                          checked={field.value?.includes('mixage')} 
                                          onCheckedChange={checked => {
                                            return checked 
                                              ? field.onChange([...field.value, 'mixage']) 
                                              : field.onChange(field.value?.filter(value => value !== 'mixage'));
                                          }} 
                                          className="border-yellow-400/70 data-[state=checked]:bg-yellow-400 data-[state=checked]:text-black" 
                                        />
                                      </FormControl>
                                      <FormLabel className="text-sm font-normal">
                                        Mixage inclus
                                      </FormLabel>
                                    </FormItem>
                                  } 
                                />
                              }
                              
                              {watchService !== "mastering" && 
                                <FormField 
                                  control={form.control} 
                                  name="additionalServices" 
                                  render={({ field }) => 
                                    <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox 
                                          checked={field.value?.includes('mastering')} 
                                          onCheckedChange={checked => {
                                            return checked 
                                              ? field.onChange([...field.value, 'mastering']) 
                                              : field.onChange(field.value?.filter(value => value !== 'mastering'));
                                          }} 
                                          className="border-yellow-400/70 data-[state=checked]:bg-yellow-400 data-[state=checked]:text-black" 
                                        />
                                      </FormControl>
                                      <FormLabel className="text-sm font-normal">
                                        Mastering inclus
                                      </FormLabel>
                                    </FormItem>
                                  } 
                                />
                              }
                              
                              <FormField 
                                control={form.control} 
                                name="urgentDelivery" 
                                render={({ field }) => 
                                  <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <Checkbox 
                                        checked={field.value} 
                                        onCheckedChange={field.onChange} 
                                        className="border-yellow-400/70 data-[state=checked]:bg-yellow-400 data-[state=checked]:text-black" 
                                      />
                                    </FormControl>
                                    <FormLabel className="text-sm font-normal">
                                      Livraison urgente (48h)
                                    </FormLabel>
                                  </FormItem>
                                } 
                              />
                              
                              <FormField 
                                control={form.control} 
                                name="extraRevisions" 
                                render={({ field }) => 
                                  <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                    <FormControl>
                                      <Checkbox 
                                        checked={field.value} 
                                        onCheckedChange={field.onChange} 
                                        className="border-yellow-400/70 data-[state=checked]:bg-yellow-400 data-[state=checked]:text-black" 
                                      />
                                    </FormControl>
                                    <FormLabel className="text-sm font-normal">
                                      Révisions supplémentaires (+2)
                                    </FormLabel>
                                  </FormItem>
                                } 
                              />
                            </div>
                            <FormMessage />
                          </FormItem>
                        } 
                      />
                      
                      <FormField 
                        control={form.control} 
                        name="description" 
                        render={({ field }) => 
                          <FormItem>
                            <FormLabel className="text-yellow-400 flex items-center gap-2">
                              <MessageSquare className="h-4 w-4" /> Description du projet
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Décrivez votre projet musical, vos influences, vos besoins spécifiques…"
                                maxLength={1200}
                                className="resize-none min-h-[120px] bg-transparent border-yellow-400/50 focus:border-yellow-400 text-white" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        } 
                      />
                      
                      <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button 
                          type="button" 
                          onClick={() => setActiveTab("infos")} 
                          className="studio-button studio-button--ghost w-full sm:w-auto"
                        >
                          <span className="absolute inset-0 bg-transparent group-hover:bg-yellow-400/10 transition-colors duration-300 z-0"></span>
                          <span className="relative z-10"><ChevronLeft className="h-5 w-5 inline mr-2" /> Retour</span>
                        </Button>
                        
                        <Button 
                          type="submit" 
                          className="studio-button studio-button--primary w-full sm:w-auto"
                        >
                          <span>Ouvrir mon application e-mail</span>
                        </Button>
                      </div>
                      <p className="studio-form-note">Relis puis envoie le brouillon dans ton application e-mail. Si elle ne s’ouvre pas, écris à <a className="studio-contact-inline" href={`mailto:${studioEmail}`}>{studioEmail}</a>.</p>
                      {draftOpened && <p className="studio-form-note" role="status">Aucune demande n’a été envoyée par le site.</p>}
                    </div>
                  </TabsContent>
                </form>
              </Form>
            </Tabs>
        </div>
      </div>
    </main>
    <Footer />
  </div>;
}
