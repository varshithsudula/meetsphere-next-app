"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, Users, ArrowLeft, ExternalLink, ShieldCheck, MessageSquare, UserPlus, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

const MOCK_MEETUP = {
  id: "1",
  title: "Next.js 16 & Turbopack Architecture Deep Dive",
  banner: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80",
  description: "Join us for an exclusive evening unpacking Vercel's latest compiler optimizations, server actions pipelines, and advanced state syncing strategies for real-time web engines. This session includes live refactoring and an open panel with core infrastructure contributors.",
  date: "June 24, 2026",
  time: "6:00 PM - 9:00 PM",
  venue: "Tech Hub Ground Floor, Sector 5",
  mapsLink: "https://maps.google.com",
  capacity: 120,
  registeredCount: 78,
  organizer: "MeetSphere Core Engineering Guild"
};

const MOCK_ATTENDEES = [
  { id: "a1", name: "Alex Rivera", role: "Senior Frontend Architect", initial: "A" },
  { id: "a2", name: "Devon Shah", role: "Systems Engineer", initial: "D" },
  { id: "a3", name: "Elena Rostova", role: "Fullstack Developer", initial: "E" }
];

export default function MeetupDetails() {
  const params = useParams();
  const [isRegistered, setIsRegistered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Networking UI States
  const [connections, setConnections] = useState<Record<string, boolean>>({});
  const [selectedProfile, setSelectedProfile] = useState<typeof MOCK_ATTENDEES[0] | null>(null);
  const [activeMessageTarget, setActiveMessageTarget] = useState<typeof MOCK_ATTENDEES[0] | null>(null);
  const [messageText, setMessageText] = useState("");

  const handleRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsRegistered(true);
    setIsOpen(false);
  };

  const toggleConnection = (id: string) => {
    setConnections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-4 md:p-8 relative">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-5xl mx-auto space-y-6 z-10 relative">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-purple-400 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Discover
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-64 md:h-96 w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MOCK_MEETUP.banner} alt={MOCK_MEETUP.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <span className="px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 backdrop-blur-md">
              Upcoming Event
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white max-w-3xl">
              {MOCK_MEETUP.title}
            </h1>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
              <CardContent className="pt-6 space-y-4">
                <h3 className="text-lg font-semibold text-slate-200 border-b border-slate-800 pb-2">About this Meetup</h3>
                <p className="text-slate-300 leading-relaxed text-base">{MOCK_MEETUP.description}</p>
              </CardContent>
            </Card>

            {/* Meetup Attendees Panel */}
            <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
              <CardContent className="pt-6 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <h3 className="text-lg font-semibold text-slate-200">Meetup Attendees</h3>
                  <span className="text-xs bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 rounded-full font-medium">Networking Active</span>
                </div>
                
                <div className="divide-y divide-slate-800/60">
                  {MOCK_ATTENDEES.map((attendee) => (
                    <div key={attendee.id} className="flex items-center justify-between py-3.5 group">
                      
                      <div 
                        className="flex items-center gap-3 cursor-pointer select-none"
                        onClick={() => setSelectedProfile(attendee)}
                      >
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-bold text-sm border border-slate-700 text-white shadow-inner">
                          {attendee.initial}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-200 group-hover:text-purple-400 transition-colors">{attendee.name}</p>
                          <p className="text-xs text-slate-400">{attendee.role}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-8 w-8 p-0 text-slate-400 hover:text-white hover:bg-slate-800"
                          onClick={() => setActiveMessageTarget(attendee)}
                        >
                          <MessageSquare className="w-4 h-4" />
                        </Button>

                        <Button 
                          size="sm" 
                          variant="outline" 
                          className={`h-8 px-3 rounded-md transition-all ${
                            connections[attendee.id] 
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20" 
                              : "border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-800"
                          }`}
                          onClick={() => toggleConnection(attendee.id)}
                        >
                          {connections[attendee.id] ? (
                            <span className="flex items-center gap-1 text-xs"><UserCheck className="w-3.5 h-3.5" /> Connected</span>
                          ) : (
                            <span className="flex items-center gap-1 text-xs"><UserPlus className="w-3.5 h-3.5" /> Connect</span>
                          )}
                        </Button>
                      </div>

                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Registration Sticky Card */}
          <div className="space-y-6">
            <Card className="bg-slate-900/60 border-slate-800 backdrop-blur-xl sticky top-6 shadow-xl">
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400">Date</p>
                      <p className="text-sm font-medium text-slate-200">{MOCK_MEETUP.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-purple-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400">Time Execution</p>
                      <p className="text-sm font-medium text-slate-200">{MOCK_MEETUP.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                    <div className="w-full">
                      <p className="text-xs text-slate-400">Physical Venue</p>
                      <p className="text-sm font-medium text-slate-200 flex justify-between items-center w-full">
                        {MOCK_MEETUP.venue}
                        <a href={MOCK_MEETUP.mapsLink} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline flex items-center gap-0.5 ml-2">
                          Maps <ExternalLink className="w-3 h-3" />
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-teal-400 mt-0.5 shrink-0" />
                    <div className="w-full">
                      <div className="flex justify-between text-xs text-slate-400 mb-1">
                        <span>Capacity Allotment</span>
                        <span className="font-medium text-slate-200">{MOCK_MEETUP.registeredCount} / {MOCK_MEETUP.capacity} filled</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" 
                          style={{ width: `${(MOCK_MEETUP.registeredCount / MOCK_MEETUP.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <hr className="border-slate-800" />
                
                <div>
                  <p className="text-xs text-slate-500 mb-1">Hosted & Verified By</p>
                  <p className="text-sm font-medium text-purple-300">{MOCK_MEETUP.organizer}</p>
                </div>

                <AnimatePresence mode="wait">
                  {!isRegistered ? (
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                      <DialogTrigger asChild>
                        <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 py-6 font-semibold text-white shadow-lg shadow-purple-950/50 rounded-xl">
                          Secure My Seat
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-slate-900 border-slate-800 text-slate-50 sm:max-w-lg shadow-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Complete Your Registration</DialogTitle>
                          <DialogDescription className="text-slate-400">
                            The organizer requires application answers before granting entry.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleRegisterSubmit} className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label htmlFor="whyAttend" className="text-sm text-slate-300">Why do you want to attend MeetSphere?</Label>
                            <Textarea required id="whyAttend" name="whyAttend" placeholder="Share your motivation..." className="bg-slate-950 border-slate-800 text-slate-100" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="whatLearn" className="text-sm text-slate-300">What specific concepts do you intend to learn?</Label>
                            <Textarea required id="whatLearn" name="whatLearn" placeholder="e.g., Server Actions..." className="bg-slate-950 border-slate-800 text-slate-100" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contribution" className="text-sm text-slate-300">What value or unique dynamic can you contribute?</Label>
                            <Textarea required id="contribution" name="contribution" placeholder="e.g., Insights..." className="bg-slate-950 border-slate-800 text-slate-100" />
                          </div>
                          <Button type="submit" className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium py-5 mt-2 rounded-lg">
                            Submit Pass Request
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-center justify-center gap-2 font-medium"
                    >
                      <ShieldCheck className="w-5 h-5 text-emerald-400" /> Registration Pass Issued
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Profile Popup Overlay */}
      <Dialog open={!!selectedProfile} onOpenChange={(open) => !open && setSelectedProfile(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-50 sm:max-w-md">
          {selectedProfile && (
            <>
              <DialogHeader className="items-center text-center">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-bold text-xl border-2 border-purple-500 mb-2 text-white">
                  {selectedProfile.initial}
                </div>
                <DialogTitle className="text-xl font-bold">{selectedProfile.name}</DialogTitle>
                <DialogDescription className="text-purple-400 font-medium">{selectedProfile.role}</DialogDescription>
              </DialogHeader>
              <div className="text-center text-sm text-slate-400 px-4 py-3 bg-slate-950 rounded-lg border border-slate-800 my-2">
                "Passionate developer building scalable systems, optimizing application state patterns, and crafting sleek user experience interactions."
              </div>
              <div className="flex gap-3 mt-2">
                <Button 
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white"
                  onClick={() => {
                    setActiveMessageTarget(selectedProfile);
                    setSelectedProfile(null);
                  }}
                >
                  Message
                </Button>
                <Button 
                  className={`flex-1 text-white ${connections[selectedProfile.id] ? "bg-emerald-600 hover:bg-emerald-500" : "bg-purple-600 hover:bg-purple-500"}`}
                  onClick={() => toggleConnection(selectedProfile.id)}
                >
                  {connections[selectedProfile.id] ? "Disconnect" : "Send Connection"}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Message Box Overlay */}
      <Dialog open={!!activeMessageTarget} onOpenChange={(open) => !open && setActiveMessageTarget(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-50 sm:max-w-md">
          {activeMessageTarget && (
            <>
              <DialogHeader>
                <DialogTitle className="text-lg font-bold flex items-center gap-2">
                  Direct Message to <span className="text-purple-400">{activeMessageTarget.name}</span>
                </DialogTitle>
                <DialogDescription>Your text safely routes straight to their primary message inbox.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <Textarea 
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={`Say hello to ${activeMessageTarget.name.split(" ")[0]}...`}
                  className="bg-slate-950 border-slate-800 text-slate-100 min-h-24 focus-visible:ring-purple-500"
                />
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium" 
                  onClick={() => {
                    alert(`Message securely dispatched to ${activeMessageTarget.name}!`);
                    setMessageText("");
                    setActiveMessageTarget(null);
                  }}
                >
                  Send Message
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
