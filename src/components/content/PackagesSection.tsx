import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PackagesGrid } from "@/components/content/PackagesGrid";
import { getPublicAddons, getPublicPackages } from "@/lib/catalog";
import {
  ADDON_GROUP_LABELS,
  packageTerms,
  type Addon,
  type AddonGroup,
} from "@/lib/pricing";

const GROUPS: AddonGroup[] = ["general", "ecommerce", "custom"];

/** Shared terms and one add-ons table shown once below all package cards. */
function PackageSharedInfo({ addons }: { addons: Addon[] }) {
  return (
    <div className="mt-stack space-y-4">
      <section className="rounded-card border border-line bg-veil p-5 md:p-6">
        <h3 className="font-serif text-xl text-fg">Applies to all packages</h3>
        <dl className="mt-4 grid gap-4 text-xs leading-6 text-muted md:grid-cols-2 md:text-sm">
          <div>
            <dt className="font-medium text-fg">Not included</dt>
            <dd className="mt-1">{packageTerms.notIncluded.join(", ")}.</dd>
          </div>
          <div>
            <dt className="font-medium text-fg">Payment</dt>
            <dd className="mt-1">
              {packageTerms.payment.standard}{" "}
              {packageTerms.payment.complex}
            </dd>
          </div>
          <div>
            <dt className="font-medium text-fg">Timeline</dt>
            <dd className="mt-1">{packageTerms.timeline}</dd>
          </div>
          <div>
            <dt className="font-medium text-fg">Rush delivery</dt>
            <dd className="mt-1">{packageTerms.rush}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="font-medium text-fg">Prices</dt>
            <dd className="mt-1">{packageTerms.prices}</dd>
          </div>
        </dl>
      </section>

      {addons.length > 0 ? (
        <section className="overflow-hidden rounded-card border border-line bg-veil">
          <div className="border-b border-line px-5 py-4 md:px-6">
            <h3 className="font-serif text-xl text-fg">Add-ons</h3>
            <p className="mt-1 text-xs leading-5 text-muted md:text-sm">
              Optional extras for your project. Prices are starting points and confirmed in
              your quote.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-sm">
              <thead>
                <tr className="border-b border-line text-[11px] tracking-[0.08em] text-faint uppercase">
                  <th scope="col" className="px-5 py-3 font-medium md:px-6">
                    Add-on
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-medium md:px-6">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {GROUPS.map((group) => {
                  const rows = addons.filter((item) => item.group === group);
                  if (rows.length === 0) return null;
                  return (
                    <FragmentGroup key={group} group={group} rows={rows} />
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function FragmentGroup({ group, rows }: { group: AddonGroup; rows: Addon[] }) {
  return (
    <>
      <tr className="border-b border-line bg-well/60">
        <th
          scope="colgroup"
          colSpan={2}
          className="px-5 py-2.5 text-[11px] font-medium tracking-[0.08em] text-accent-text uppercase md:px-6"
        >
          {ADDON_GROUP_LABELS[group]}
        </th>
      </tr>
      {rows.map((item) => (
        <tr key={item.id} className="border-b border-line last:border-b-0">
          <td className="px-5 py-3 text-body md:px-6">{item.name}</td>
          <td className="px-5 py-3 text-right font-medium whitespace-nowrap text-fg md:px-6">
            {item.price}
          </td>
        </tr>
      ))}
    </>
  );
}

/** Services page pricing packages grid, shared terms and add-ons. */
export async function PackagesSection() {
  const [packages, addons] = await Promise.all([
    getPublicPackages(),
    getPublicAddons(),
  ]);

  return (
    <section id="packages" className="mt-10 scroll-mt-24 md:mt-14">
      <Container>
        <p className="mb-5 text-sm leading-6 text-muted md:mb-7">
          Pick a package, or message me and I&apos;ll help you choose.
        </p>
        <div className="grid gap-3 md:grid-cols-2 md:items-end md:gap-4">
          <div>
            <Eyebrow>Packages</Eyebrow>
            <h2 className="mt-2.5 max-w-[520px] font-serif text-[clamp(1.5rem,3.2vw,2.3rem)] leading-[1.15] text-fg">
              Clear starting prices for common website projects.
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted md:max-w-[380px] md:justify-self-end md:text-right">
            Pick a package as a starting point. Every project gets a written quote that
            confirms the pages, features, timeline and number of revision rounds.
          </p>
        </div>

        {packages.length === 0 ? (
          <p className="mt-8 rounded-card border border-line bg-veil px-5 py-8 text-center text-sm text-muted">
            Packages are being updated. Get in touch for a current quote.
          </p>
        ) : (
          <PackagesGrid packages={packages} />
        )}

        <PackageSharedInfo addons={addons} />
      </Container>
    </section>
  );
}
