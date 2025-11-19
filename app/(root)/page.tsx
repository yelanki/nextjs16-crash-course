import Hello from "@/app/components/Hello";

export default function Home() {
  console.log("Home Page Server Component Rendered  ");
  return (
    <main>
      <div className="flex  items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     My Next.js 16 App 
    </div>
    </main>
    
  );
}
