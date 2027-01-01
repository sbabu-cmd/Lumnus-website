import Link from "next/link";
import { PageHero } from "../components/PageHero";

export default function Recruitment() {
  return (
    <>
      <PageHero title="Join Lumnus" image="/LumnusGroup.JPG" position="center 40%">
        <p>Recruitment starts in spring 2027. Fill out the interest form to receive updates about applying.</p>
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSdvqo5TfS14-LYCSvGX5HmuVMUBd70zS2a95IoFNtysw8MnzA/viewform" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 text-base font-medium text-background">
          Spring 2027 interest form ↗
        </a>
      </PageHero>
      <nav aria-label="Explore Lumnus" className="mx-auto grid max-w-7xl gap-6 px-6 py-12 text-2xl sm:grid-cols-2 sm:px-12">
        <Link className="border-t border-white/25 py-5 hover:underline" href="/about">Meet the team →</Link>
        <Link className="border-t border-white/25 py-5 hover:underline" href="/projects">Explore client projects →</Link>
      </nav>
    </>
  );
}
