import React from 'react';
import { Target, Lightbulb, ShieldCheck, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="bg-slate-50 py-20 border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary-dark mb-6">À Propos des Délices d'Ana</h1>
          <p className="text-lg text-secondary max-w-3xl mx-auto leading-relaxed">
            Basé à Douala Bapanda, Les Délices d'Ana est un centre d'excellence dédié à la production artisanale 
            de jus de fruits naturels et à l'art de la pâtisserie fine.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-primary">Notre Mission</h2>
            <p className="text-secondary leading-relaxed">
              Depuis sa création, Les Délices d'Ana s'est imposé comme une référence à Bapanda pour son expertise unique. 
              Notre "Formation Spéciale en Production et Conservation de Jus de Fruits" est devenue un rendez-vous incontournable pour ceux qui souhaitent 
              maîtriser l'art des boissons naturelles sans conservateurs chimiques. Nous mettons un point d'honneur à valoriser les richesses de nos terroirs 
              tout en offrant des pâtisseries fines qui accompagnent parfaitement nos jus artisanaux.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <Target className="text-primary h-8 w-8" />
                <h4 className="font-bold">Naturalité</h4>
                <p className="text-xs text-secondary">Zéro additif, zéro conservateur chimique. Le fruit dans toute sa splendeur.</p>
              </div>
              <div className="space-y-2">
                <ShieldCheck className="text-primary h-8 w-8" />
                <h4 className="font-bold">Transmission</h4>
                <p className="text-xs text-secondary">Partager nos secrets pour promouvoir l'entrepreneuriat local.</p>
              </div>
            </div>
          </div>
          <div className="bg-primary/5 rounded-3xl p-8 border-2 border-primary/10 border-dashed relative overflow-hidden">
            <img src="/ana-image-2.jpg" alt="Les Délices d'Ana Workshop" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" />
            <h3 className="text-xl font-bold mb-6 text-secondary-dark relative z-10">Notre Savoir-faire</h3>
            <ul className="grid grid-cols-1 gap-3 relative z-10">
              {[
                "Production de Jus de Fruits (Bissap, Gingembre, etc.)",
                "Pâtisserie Fine & Gâteaux Événementiels",
                "Service Traiteur pour Cocktails & Réceptions",
                "Formations Pratiques en Production de Jus",
                "Ateliers de Pâtisserie Créative",
                "Conseil en Conservation Naturelle",
                "Buffets Sucrés & Salés sur mesure",
                "Vente en gros et détail de Jus Frais"
              ].map(item => (
                <li key={item} className="flex items-center text-sm text-secondary font-medium">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 mb-10 text-center bg-primary p-16 rounded-[2rem] text-white">
        <h2 className="text-3xl font-bold mb-6">Envie d'apprendre ou de déguster ?</h2>
        <p className="text-primary-light mb-8 max-w-2xl mx-auto">
          Que vous souhaitiez commander nos délices pour votre prochain événement ou vous inscrire à notre 
          prochaine session de formation à Bapanda, nous sommes à votre écoute.
        </p>
        <button className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
          Nous contacter
        </button>
      </section>
    </div>
  );
};

export default About;
