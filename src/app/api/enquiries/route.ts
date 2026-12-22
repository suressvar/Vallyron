import { submit } from "@/lib/delivery";
import { validate } from "@/content/enquiry";
export async function POST(request: Request) {
  return submit(request, "enquiries", validate);
}
