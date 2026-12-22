import { submit } from "@/lib/delivery";
import { validateIncubation } from "@/content/incubation";
export async function POST(request: Request) {
  return submit(request, "incubation", validateIncubation);
}
