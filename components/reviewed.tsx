import { site } from "@/lib/site";
import { lastmod } from "@/lib/lastmod";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const REG_LINE = `${site.doctor.registrationCouncil} Reg. No. ${site.doctor.registrationNumber}`;

export function ReviewedBy({
  url,
  medical = true,
}: {
  url: string;
  medical?: boolean;
}) {
  return (
    <p className="rev-line">{`${medical ? "Medically reviewed" : "Reviewed"} by ${site.doctor.name}, ${site.doctor.role} (MCh CTVS), ${site.brand}, ${site.address.city}. ${REG_LINE}. Last reviewed ${fmtDate(lastmod(url))}.`}</p>
  );
}
