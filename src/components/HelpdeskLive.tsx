import { HelpdeskLater } from "./Later";
import { getWhatsOn } from "@/lib/content";

export default async function HelpdeskLive() {
  const { events, classes } = await getWhatsOn();
  return <HelpdeskLater live={{ events, classes }} />;
}
