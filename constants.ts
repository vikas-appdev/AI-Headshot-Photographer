
import type { HeadshotStyle } from './types';

export const HEADSHOT_STYLES: HeadshotStyle[] = [
  {
    id: 'corporate-grey',
    name: 'Corporate Grey',
    prompt: 'Generate a professional corporate headshot of the person in the image with a solid light grey backdrop. The person should be wearing professional business attire like a suit or a blazer. The lighting should be soft and even.',
    thumbnail: 'https://picsum.photos/id/1005/300/200',
  },
  {
    id: 'tech-office',
    name: 'Modern Tech Office',
    prompt: 'Generate a professional headshot of the person in the image. They should be in a modern, brightly lit tech office with a slightly blurred background showing subtle hints of glass walls and screens. The person should be wearing smart casual attire.',
    thumbnail: 'https://picsum.photos/id/1/300/200',
  },
  {
    id: 'outdoor-natural',
    name: 'Outdoor Natural',
    prompt: 'Generate a professional headshot of the person in the image. The photo should be taken outdoors with soft, natural light and a blurred, natural background like a park or garden. The person should look approachable and friendly.',
    thumbnail: 'https://picsum.photos/id/1015/300/200',
  },
  {
    id: 'black-and-white',
    name: 'Classic B&W',
    prompt: 'Generate a classic, dramatic black and white professional headshot of the person in the image against a dark, textured backdrop. Use strong side lighting to create depth and character.',
    thumbnail: 'https://picsum.photos/id/1011/300/200',
  },
    {
    id: 'studio-blue',
    name: 'Studio Blue',
    prompt: 'Generate a clean and modern professional headshot of the person in the image. The person should be against a solid, deep blue studio backdrop. The lighting should be professional studio quality, creating a crisp and clear portrait.',
    thumbnail: 'https://picsum.photos/id/431/300/200',
  },
  {
    id: 'creative-mural',
    name: 'Creative Mural',
    prompt: 'Generate a creative and vibrant headshot of the person in the image. The background should be a colorful and artistic street art mural, tastefully blurred. The person should have a confident and creative expression.',
    thumbnail: 'https://picsum.photos/id/1059/300/200',
  }
];
