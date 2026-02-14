export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

const TOTAL_IMAGES = 29; 

export const projects: Project[] = Array.from({ length: TOTAL_IMAGES }, (_, i) => {
  const imageNumber = i + 2; 
  const imageName = `name${imageNumber}.jpg`; // Change .jpg to .JPG if needed
  
  // LOG THIS: Check your browser console to see these prints!
  console.log(`Looking for: /gallery/${imageName}`);

  return {
    id: imageNumber,
    title: `Pyrography Piece #${imageNumber}`,
    category: "Wood Burning",
    image: `/gallery/${imageName}`, 
    description: "Hand-burned detail on natural wood grain."
  };
});