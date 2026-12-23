export default function unsplashLoader({ src, width }: { src: string; width: number }) {
  return `https://images.unsplash.com/${src}?auto=format&fit=crop&q=75&w=${width}`;
}
