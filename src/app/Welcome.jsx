import React, { useState, useEffect } from 'react';

const Welcome = () => {
  const [isRotated, setIsRotated] = useState(false);
  const [isSlided, setIsSlided] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);

  useEffect(() => {
    const rotateTimer = setTimeout(() => setIsRotated(true), 1000);
    const slideTimer = setTimeout(() => setIsSlided(true), 2000);
    const contentTimer = setTimeout(() => setIsContentVisible(true), 3000);

    return () => {
      clearTimeout(rotateTimer);
      clearTimeout(slideTimer);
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

{/* Arm image */}
<div
  className={`
    absolute top-1/4 ml-2 left-1/2 transform -translate-y-[16rem]
    transition-transform duration-1000 ease-in-out
    ${isSlided ? 'sm:-translate-x-[calc(50%)] -translate-x-1/2' : '-translate-x-[1500%]'}
    sm:top-[40%] top-1/2
  `}
>
  <img
    src="welcomeassets/arm.png"
    alt="Arm"
    className="w-[450px] mt-[-5rem] ml-[-20%] sm:w-[400px] h-auto max-w-none "
  />
</div>

{/* Bracelet image */}
<div
  className={`
    absolute sm:top-[57%] top-[29%] left-1/2 transform -translate-y-[20rem]
    transition-transform duration-1000 ease-in-out
    ${isSlided ? 'sm:translate-x-[calc(50%-12rem)] -translate-x-[55%] sm:scale-[35%] scale-[9%] sm:mt-4 -mt-4' : 'translate-x-[1500%]'}
  `}
>
  <img
    src="welcomeassets/bracelet.png"
    alt="Bracelet"
    className="w-[640px] mt-[-25rem] sm:w-44 h-auto max-w-none"
  />
</div>
      {/* New content */}

    </div>
  );
};

export default Welcome;