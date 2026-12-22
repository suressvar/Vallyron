import { permanentRedirect } from "next/navigation";
import { clientProjects } from "@/content/navigation";

export default function Work() {
  permanentRedirect(clientProjects);
}
