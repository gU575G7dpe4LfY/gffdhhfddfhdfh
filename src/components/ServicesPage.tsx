import React, { useState, useEffect } from 'react';
import { ArrowLeft, Eye, Users, Shield, Clock, Zap } from 'lucide-react';

interface ServicesPageProps {
  onBack: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onBack }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 300);
  }, []);

  const services = [
    {
      id: 'views',
      icon: Eye,
      title: 'Vues HQ',
      description: 'Vues de haute qualité pour vos vidéos',
      prices: [
        { amount: '1K', price: '5€' },
        { amount: '10K', price: '35€' },
        { amount: '100K', price: '250€' }
      ],
      features: ['Vues réelles', 'Livraison rapide', 'Garantie 30 jours']
    },
    {
      id: 'followers',
      icon: Users,
      title: 'Followers HQ',
      description: 'Followers actifs et engagés',
      prices: [
        { amount: '500', price: '8€' },
        { amount: '5K', price: '60€' },
        { amount: '50K', price: '450€' }
      ],
      features: ['Profils réels', 'Rétention élevée', 'Support 24/7']
    }
  ];

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Fond Matrix animé */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-green-400/20 font-mono text-sm animate-matrix-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            >
              {['0', '1', 'X', '#', '█', '▓', '▒', '░'][Math.floor(Math.random() * 8)]}
            </div>
          ))}
        </div>
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70 pointer-events-none" />

      {/* Header avec bouton retour */}
      <div className={`relative z-20 p-6 transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <button
          onClick={onBack}
          className="group flex items-center gap-3 px-6 py-3 bg-black/60 backdrop-blur-sm
                    border border-green-400/50 rounded-lg
                    text-green-400 font-mono font-bold tracking-wide
                    transition-all duration-300 ease-out
                    hover:text-white hover:scale-105 hover:border-green-400/80
                    hover:shadow-lg hover:shadow-green-400/20"
        >
          <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Retour</span>
        </button>
      </div>

      {/* Titre principal */}
      <div className={`relative z-20 text-center mb-12 transition-all duration-1200 ease-out delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h1 className="text-4xl md:text-6xl font-bold font-mono text-white mb-4 tracking-[0.1em]"
            style={{ textShadow: '0 0 20px #00FF41, 0 0 40px #00FF41' }}>
          SERVICES MATRIX
        </h1>
        <p className="text-green-400 text-lg font-mono tracking-wide">
          Boostez votre présence digitale avec nos solutions premium
        </p>
      </div>

      {/* Grille des services */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className={`group relative bg-black/80 backdrop-blur-md border border-green-400/30 rounded-xl p-6
                           transition-all duration-700 ease-out hover:scale-105 hover:border-green-400/60
                           hover:shadow-2xl hover:shadow-green-400/20 cursor-pointer
                           ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
                onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
              >
                {/* Effet de fond au hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 via-transparent to-green-400/5 
                               opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />

                {/* Lignes de scan */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
                  <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/60 to-transparent
                                 top-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-green-400/60 to-transparent
                                 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Icône et titre */}
                <div className="relative z-10 flex items-center gap-4 mb-4">
                  <div className="p-3 bg-green-400/10 rounded-lg border border-green-400/30 group-hover:border-green-400/60 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-green-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold font-mono text-white group-hover:text-green-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-400 font-mono text-sm mb-6 group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Prix */}
                <div className="space-y-2 mb-6">
                  {service.prices.map((price, priceIndex) => (
                    <div key={priceIndex} className="flex justify-between items-center p-2 bg-black/40 rounded border border-green-400/20">
                      <span className="text-green-400 font-mono font-bold">{price.amount}</span>
                      <span className="text-white font-mono font-bold">{price.price}</span>
                    </div>
                  ))}
                </div>

                {/* Fonctionnalités */}
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-gray-400 font-mono text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Bouton d'action */}
                <button className="w-full mt-6 py-3 bg-gradient-to-r from-green-400/20 to-green-400/10 
                                 border border-green-400/50 rounded-lg
                                 text-green-400 font-mono font-bold tracking-wide
                                 transition-all duration-300 ease-out
                                 hover:from-green-400/30 hover:to-green-400/20 hover:text-white
                                 hover:border-green-400/80 hover:shadow-lg hover:shadow-green-400/20">
                  Commander
                </button>

                {/* Particules au hover */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-green-400/60 rounded-full animate-energy-particles"
                      style={{
                        left: `${10 + Math.random() * 80}%`,
                        top: `${10 + Math.random() * 80}%`,
                        animationDelay: `${i * 0.2}s`,
                        animationDuration: '2s'
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer avec garanties */}
      <div className={`relative z-20 bg-black/60 backdrop-blur-sm border-t border-green-400/30 p-8 transition-all duration-1500 ease-out delay-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <Shield className="w-8 h-8 text-green-400" />
              <h4 className="text-white font-mono font-bold">Sécurisé</h4>
              <p className="text-gray-400 font-mono text-sm">Paiements cryptés et données protégées</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Clock className="w-8 h-8 text-green-400" />
              <h4 className="text-white font-mono font-bold">Rapide</h4>
              <p className="text-gray-400 font-mono text-sm">Livraison sous 24h maximum</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Zap className="w-8 h-8 text-green-400" />
              <h4 className="text-white font-mono font-bold">Qualité</h4>
              <p className="text-gray-400 font-mono text-sm">Résultats garantis ou remboursé</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};