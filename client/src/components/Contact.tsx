import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { HashLink } from "react-router-hash-link";
import { Mail } from "lucide-react";
import { LINKS } from "@/lib/config";
import ContactForm from "@/components/ContactForm";

export default function Contact () {

  return (
   <section id="contact" className="py-20 bg-concrete-dark relative overflow-hidden">
      
      <div className="absolute inset-0">
        <div className="absolute top-12 left-12 w-32 h-32 bg-electric/5 border-2 border-electric/20 transform rotate-12"></div>
        <div className="absolute bottom-12 right-12 w-28 h-28 bg-cyber-blue/5 border-2 border-cyber-blue/20 transform -rotate-12"></div>
        <div className="absolute top-2/3 left-1/3 w-2 h-36 bg-neon-green/10 transform rotate-45"></div>
        <div className="absolute bottom-1/4 right-1/4 w-16 h-16 bg-electric/3 border border-electric/30 transform rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black text-4xl md:text-6xl mb-6 text-foreground cursor-default">
              Join The <span className="text-electric">Revolution</span>
            </h2>
            
            <div className="terminal-block mb-8 text-left max-w-2xl mx-auto cursor-default">
            <div className="text-neon-green">
              $ Club404-AU --connect
            </div>
            <div className="text-foreground mt-2">
              Initializing connection...
            </div>
            <div className="text-electric mt-1">
              Ready to accept new members!
            </div>
          </div>
          
          <p className="font-mono text-lg text-muted-foreground mb-12 leading-relaxed cursor-default">
            Ready to level up your coding skills? Join Club 404 AU and be part of 
            Aliah University's most innovative tech community.
          </p>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-3 gap-8 mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="card-brutal text-left group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="font-display font-bold text-xl text-electric mb-3 group-hover:text-foreground transition-colors cursor-default">
                Location
              </h3>
              <div className="font-mono text-muted-foreground cursor-text">
                <div>Aliah University</div>
                <div>New Town, Kolkata</div>
                <div>West Bengal, India</div>
              </div>
            <div className="mt-4 h-1 w-full bg-electric transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </motion.div>
            
            <motion.div 
              className="card-brutal text-left group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="font-display font-bold text-xl text-neon-green mb-3 group-hover:text-foreground transition-colors cursor-default">
                Connect
              </h3>
              <div className="font-mono text-muted-foreground space-y-2 cursor-text">
                <div>LinkedIn: Club 404 AU || Aliah University</div>
                <div>x: @club404aliah</div>
                <div>Instagram: @club404aliah.official</div>
              </div>
           <div className="mt-4 h-1 w-full bg-neon-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </motion.div>
            
              <motion.div 
              className="card-brutal text-left group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="font-display font-bold text-xl text-cyber-blue mb-3 group-hover:text-foreground transition-colors cursor-default">
                Meet Up
              </h3>
              <div className="font-mono text-muted-foreground space-y-2 cursor-default">
                <div>Coming Soon</div>
              </div>
             <div className="mt-4 h-1 w-full bg-cyber-blue transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </motion.div>
          </motion.div>

          <motion.div
            className="card-brutal text-left mb-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-electric" />
                <h3 className="font-display font-bold text-2xl text-foreground">
                  Send Us <span className="text-electric">Mail</span>
                </h3>
              </div>
              <span className="font-mono text-xs text-neon-green">
                $ club404.mail.send()
              </span>
            </div>
            <ContactForm />
          </motion.div>
          
          <div className="divider-brutal mb-8"></div>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <a href={LINKS.discord} target="_blank" rel="noopener noreferrer">
            <Button className="btn-brutal text-lg px-8 py-4">
              Join Discord
            </Button>
            </a>
            <HashLink to="#events">
              <Button
                variant="outline"
                className="font-mono font-bold uppercase tracking-wider bg-transparent border-4 border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-4"
              >
                Upcoming Events
              </Button>
            </HashLink>
          </motion.div>
          
          <div className="terminal-block mt-12 text-left max-w-xl mx-auto cursor-default">
            <div className="text-foreground">
              {"> Welcome to Club 404 AU"}
            </div>
            <div className="text-electric mt-1">
              {"> Error 404: Ordinary coders not found"}
            </div>
            <div className="text-neon-green mt-1">
              {"> Exceptional developers detected"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
