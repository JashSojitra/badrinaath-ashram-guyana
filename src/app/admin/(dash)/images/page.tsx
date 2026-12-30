import { Suspense } from "react";
import Gate, { AdminLoading } from "@/components/admin/Gate";
import ImagesPanel from "@/components/admin/ImagesPanel";
import { imageGroups } from "@/content/images";
import { q } from "@/lib/db";
import { h1 } from "@/components/admin/ui";

export const metadata = { title: "Site photos" };

export default function Page() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Gate min="admin">
        {async () => {
          const rows = await q<{ src: string; url: string; updated_at: string }>(`SELECT src, url, updated_at::text FROM image_overrides`);
          const overrides = Object.fromEntries(rows.map((r) => [r.src, r.url]));
          return (
            <>
              <h1 className={h1}>Site photos</h1>
              <p className="mb-8 mt-2 max-w-2xl text-ink/70">
                Replace a photo and it changes everywhere it shows. You can always put the original back.
              </p>
              <ImagesPanel groups={imageGroups} initial={overrides} />
            </>
          );
        }}
      </Gate>
    </Suspense>
  );
}
