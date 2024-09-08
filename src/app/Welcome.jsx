import React, { useState, useEffect } from 'react';

const Welcome = () => {
  const [isRotated, setIsRotated] = useState(false);
  const [isSlidedArm, setIsArmSlided] = useState(false);
  const [isSlidedBracelet, setIsBraceletSlided] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);

  useEffect(() => {
    const rotateTimer = setTimeout(() => setIsRotated(true), 1000);
    const slideArmTimer = setTimeout(() => setIsArmSlided(true), 2000);
    const slideBraceletTimer = setTimeout(() => setIsBraceletSlided(true), 3000);
    const contentTimer = setTimeout(() => setIsContentVisible(true), 4000);

    return () => {
      clearTimeout(rotateTimer);
      clearTimeout(slideArmTimer);
      clearTimeout(slideBraceletTimer);
      clearTimeout(contentTimer);
    };
  }, []);


  return (
    <div className="relative w-full min-h-screen bg-[#F5F2E9] overflow-x-hidden">
      {/* Sign container */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4">
        <div
          className={`
            transition-transform duration-1000 ease-in-out origin-top
            ${isRotated ? 'rotate-0' : 'rotate-180'}
          `}
        >
          <img
            src="download.png"
            alt="Welcome sign"
            className="w-72 h-auto"
          />
        </div>
      </div>

      {/* Image container */}
      <div className="relative w-full h-[60vh] overflow-hidden">
        {/* Arm image */}
        <div
          className={`
            absolute left-1/2 transform
            transition-all duration-1000 ease-in-out
            ${isSlidedArm ? 'sm:-translate-x-[calc(50%)] -translate-x-1/2 opacity-100' : '-translate-x-[150%] opacity-0'}
            sm:top-[40%] top-[50%]
            z-10
          `}
        >
          <img
            src="welcomeassets/arm.png"
            alt="Arm"
            className="w-[450px] ml-[-20%] sm:w-[400px] h-auto max-w-none"
          />
        </div>

        {/* Bracelet image */}
        <div
          className={`
            absolute left-1/2 transform
            transition-all duration-1000 ease-in-out
            ${isSlidedBracelet ? 'sm:translate-x-[calc(50%-14rem)] -translate-x-[57%] opacity-100' : 'translate-x-[150%] opacity-0'}
            sm:top-[58%] top-[29.45%]
            z-20
          `}
        >
          <img
            src="welcomeassets/bracelet.png"
            alt="Bracelet"
            className="w-[655px] mt-[-29rem] sm:w-44 h-auto max-w-none sm:scale-[35%] scale-[10%]"
          />
        </div>
      </div>
      {/* New content */}
      <div className={`relative pt-[60vh] pb-16 px-4 transition-opacity duration-1000 ${isContentVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-4xl mx-auto bg-white bg-opacity-90 p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-[#4A3C31] mb-4">Bienvenue chez Bracelet Tunisie</h1>
    <p className="text-lg text-[#4A3C31] mb-6">Chez Bracelet Tunisie, nous croyons en plus que simplement vendre des produits – nous créons des expériences et construisons des relations durables avec nos clients.</p>
    
    <h2 className="text-2xl font-semibold text-[#4A3C31] mb-4">Notre Engagement envers Vous</h2>
    <ul className="list-disc list-inside mb-6 text-[#4A3C31]">
      <li className="mb-2"><strong>Assurance Qualité :</strong> Chaque article de notre collection est soigneusement sélectionné et rigoureusement testé pour garantir qu'il répond à nos normes élevées de qualité et de style.</li>
      <li className="mb-2"><strong>Sélection Innovante :</strong> Nous mettons constamment à jour notre inventaire pour vous apporter les dernières tendances et les classiques intemporels, vous assurant de toujours trouver quelque chose qui correspond à votre style unique.</li>
      <li><strong>Expérience d'Achat Fluide :</strong> Profitez d'une interface conviviale, de transactions sécurisées et d'une livraison rapide – car votre confort est notre priorité.</li>
    </ul>
    
    <h2 className="text-2xl font-semibold text-[#4A3C31] mb-4">Notre Promesse</h2>
    <p className="text-lg text-[#4A3C31] mb-6">Nous ne sommes pas là simplement pour vendre – nous sommes là pour dépasser vos attentes. Du moment où vous parcourez notre collection jusqu'à longtemps après l'arrivée de votre achat à votre porte, nous nous consacrons à assurer votre entière satisfaction.</p>
    
    <p className="text-lg text-[#4A3C31] mb-4">Découvrez la différence Bracelet Tunisie aujourd'hui. Bienvenue dans un monde où le style rencontre la substance, et où chaque achat raconte une histoire.</p>
    
    <p className="text-xl font-bold text-[#1A9D8F] italic">Bracelet Tunisie – Élevez Votre Style, Enrichissez Votre Vie</p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;