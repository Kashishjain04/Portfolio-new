import { me } from "@/data/me";

export const dynamic = "force-static";

export function GET() {
  return Response.json(me);
}
