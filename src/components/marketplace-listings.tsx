"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Package, Sprout } from "lucide-react";
import type { Role } from "@/lib/auth";
import { lookup, type DataRow, type DataSet } from "@/lib/resources";
import { money } from "@/lib/utils";
import { Actions } from "@/components/resource-table";
import { RecordForm } from "@/components/record-form";

export function MarketplaceListings({ rows, data, writable, role, userId, unavailable = false }: {
  rows: DataRow[];
  data: DataSet;
  writable: boolean;
  role: Role;
  userId: string;
  unavailable?: boolean;
}) {
  const [query, setQuery] = useState("");
  const filtered = rows.filter(row => {
    const crop = lookup("crops", row.crop_id, data);
    const district = lookup("districts", row.district_id, data);
    const categoryId = data.crops?.find(item => item.id === row.crop_id)?.category_id;
    const category = categoryId ? lookup("crop_categories", categoryId, data) : "";
    return `${crop} ${district} ${category}`.toLowerCase().includes(query.trim().toLowerCase());
  });

  return <section className="scroll-mt-28" id="produce_listings" aria-label="Available produce listings">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><label className="block w-full max-w-sm"><span className="sr-only">Search available listings</span><input className="text-sm" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search produce or location…" /></label>{writable && <RecordForm kind="produce_listings" data={data}/>}</div>
    {filtered.length === 0 ? <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-12 text-center"><Package className="mx-auto size-9 text-primary"/><h2 className="mt-4 font-bold">{unavailable ? "Listings are temporarily unavailable" : query ? "No matching listings" : "No produce listings yet"}</h2><p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{unavailable ? "We could not load current produce. Please try again shortly." : query ? "Try a different crop or location." : writable ? "When you publish available produce, your listing will appear here for buyers to discover." : "New produce will appear here when farmers publish available harvests."}</p></div> : <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{filtered.map(row => {
      const crop = lookup("crops", row.crop_id, data);
      const district = lookup("districts", row.district_id, data);
      const categoryId = data.crops?.find(item => item.id === row.crop_id)?.category_id;
      const category = categoryId ? lookup("crop_categories", categoryId, data) : "Produce";
      const imageUrl = row.has_photo ? `/api/images?listing=${encodeURIComponent(row.id)}` : null;
      return <article key={row.id} data-record-id={row.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg">
        <div className="relative aspect-[16/10] bg-muted">{imageUrl ? <Image src={imageUrl} alt={`${crop} produce`} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover"/> : <div className="grid size-full place-items-center text-primary/60" aria-label={`${crop} listing has no photo`}><Sprout className="size-14"/></div>}<span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-foreground">{category}</span><span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{String(row.status).replaceAll("_", " ")}</span></div>
        <div className="p-5"><div className="flex items-start justify-between gap-3"><h2 className="text-xl font-bold">{crop}</h2><span className="shrink-0 text-right text-xs text-muted-foreground">{row.quality ? String(row.quality).replaceAll("_", " ") : "Quality not specified"}</span></div><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Package className="size-4 text-primary"/>{String(row.quantity)} {String(row.unit)}</span><span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-primary"/>{district}</span></div><p className="mt-4 text-2xl font-bold text-primary">{money(Number(row.price))}<span className="ml-1 text-xs font-medium text-muted-foreground">/ {String(row.unit)}</span></p><p className="mt-1 text-xs text-muted-foreground">Asking price · available from {String(row.available_on)}</p>
          <details className="mt-4 border-t border-border pt-3"><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-primary">View details</summary><dl className="grid grid-cols-2 gap-x-3 gap-y-2 pb-3 text-sm"><dt className="text-muted-foreground">Crop category</dt><dd>{category}</dd><dt className="text-muted-foreground">Approximate location</dt><dd>{district}</dd><dt className="text-muted-foreground">Supplier</dt><dd>Participating farmer</dd><dt className="text-muted-foreground">Availability</dt><dd>{String(row.status).replaceAll("_", " ")}</dd></dl><p className="text-xs leading-relaxed text-muted-foreground">Confirm quality, final quantity, price and collection arrangements with the seller before making a purchase agreement.</p></details>
          <div className="mt-3 border-t border-border pt-4"><Actions kind="produce_listings" row={row} data={data} writable={writable} role={role} userId={userId}/></div>
        </div>
      </article>;
    })}</div>}
    {rows.length > 0 && <p className="mt-4 text-xs text-muted-foreground">Showing {filtered.length} of {rows.length} listings on this page. Prices and quantities use each listing’s own measurement unit.</p>}
  </section>;
}
