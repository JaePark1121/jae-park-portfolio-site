import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import QiMeta from "@/components/QiMeta";
import { NoteLearning, Moms } from "@/components/Apps";
import Contact from "@/components/Contact";

export default function Page() {
  return (<><Nav /><main id="main"><Hero /><Projects /><QiMeta /><NoteLearning /><Moms /></main><Contact /></>);
}
