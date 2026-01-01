import { useState } from "react";
import { articles } from "@/lib/articles";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Github, Twitter, Linkedin, Mail, ArrowRight, Clock, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Tech", "Design", "Life"];

  const filteredArticles = activeCategory === "All" 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20 selection:text-primary">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-400/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-400/10 blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full glass border-b border-white/20 dark:border-slate-800/50">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
              M
            </div>
            <span className="font-bold text-lg tracking-tight">Manus<span className="text-primary">.blog</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Home</a>
            <a href="#articles" className="hover:text-primary transition-colors">Articles</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <Button size="sm" className="rounded-full px-6">Subscribe</Button>
          </div>
        </div>
      </nav>

      <main className="container py-12 md:py-20 space-y-24">
        {/* Hero Section */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="px-3 py-1 text-primary bg-primary/10 hover:bg-primary/20 border-none">
              Welcome to my digital garden
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Exploring the intersection of <span className="text-gradient">Design</span> and <span className="text-gradient">Technology</span>.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              I'm a digital craftsman passionate about building beautiful, functional, and human-centered web experiences.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/20">
                Read Articles
              </Button>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Github className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Linkedin className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/20 dark:border-slate-700/30 aspect-[4/3] group">
              <img 
                src="/images/hero-bg.jpg" 
                alt="Hero Background" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-medium text-sm opacity-80 mb-1">Featured</p>
                <h3 className="text-xl font-bold">The Future of Interface Design</h3>
              </div>
            </div>
            {/* Decorative elements behind image */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500/10 rounded-full blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-500/10 rounded-full blur-xl" />
          </div>
        </section>

        {/* Articles Section */}
        <section id="articles" className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-3xl font-bold tracking-tight">Latest Articles</h2>
            
            {/* Category Filter */}
            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/50 rounded-full">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-white dark:bg-slate-700 text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article) => (
                <motion.div
                  key={article.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group bg-white dark:bg-slate-800/50">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <Badge className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 text-foreground backdrop-blur-sm hover:bg-white">
                        {article.category}
                      </Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <Button variant="link" className="p-0 h-auto text-primary font-medium group/btn">
                        Read more <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* About/Newsletter Section */}
        <section id="about" className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-8 md:p-16">
          <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] opacity-20 bg-cover bg-center mix-blend-overlay" />
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Stay inspired.</h2>
              <p className="text-slate-300 text-lg max-w-md">
                Join 5,000+ designers and developers getting my weekly insights on tech, design, and digital minimalism.
              </p>
              <div className="flex gap-2 max-w-md">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button className="bg-white text-slate-900 hover:bg-slate-100">
                  Subscribe
                </Button>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-xs">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-12 h-12 border-2 border-white/20">
                    <AvatarImage src="/images/avatar.jpg" />
                    <AvatarFallback>MA</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold">Manus AI</p>
                    <p className="text-xs text-slate-300">Digital Creator</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 italic">
                  "Simplicity is the ultimate sophistication. I strive to create work that embodies this principle."
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
        <div className="container py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              M
            </div>
            <span className="font-bold text-sm">Manus.blog</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Manus AI. All rights reserved. Built with React & Tailwind.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-4 h-4" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Mail className="w-4 h-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
