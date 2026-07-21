import { ArrowUpRight } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Row = {
  asin: string
  units: number
  revenue: number
  acos: number
  tacos: number
  contribution: number
}

const rows: Row[] = [
  { asin: "B08N5WRWNW", units: 4218, revenue: 187_402, acos: 12.4, tacos: 8.1, contribution: 41_233 },
  { asin: "B0BDHWDR12", units: 2914, revenue: 112_988, acos: 18.9, tacos: 10.6, contribution: 19_402 },
  { asin: "B09XYZQ4R7", units: 1892, revenue: 88_501, acos: 24.3, tacos: 14.2, contribution: 8_120 },
  { asin: "B07L2M8CDH", units: 1207, revenue: 51_338, acos: 33.1, tacos: 19.7, contribution: 1_042 },
  { asin: "B0CQWK4P32", units: 764, revenue: 27_612, acos: 41.8, tacos: 26.4, contribution: -3_910 },
]

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
const compactNum = new Intl.NumberFormat("en-US")
const percent = (n: number) => `${n.toFixed(1)}%`

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded-sm bg-primary" aria-hidden />
            <span className="text-sm font-medium tracking-tight">
              Bispoke — Design System
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            source: /docs/design-system.md · updated{" "}
            <span className="font-mono tabular-nums">2026-07-21</span>
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-[1140px] px-4 py-12 md:px-6 md:py-16">
        <div className="mb-10 max-w-2xl">
          <h1 className="text-3xl font-medium leading-tight tracking-tight">
            C-suite-ready analytics — wherever you already work.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Three sample surfaces built on the same tokens v0 will use:
            a KPI tile, a compact data table with tabular numerics, and a
            dialog for irreversible actions. Data is placeholder.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <Card className="col-span-12 md:col-span-4">
            <CardHeader>
              <CardDescription className="text-xs uppercase tracking-wide">
                Trailing 7-day revenue
              </CardDescription>
              <div className="flex items-baseline justify-between">
                <CardTitle className="font-mono text-3xl tabular-nums">
                  {currency.format(468_841)}
                </CardTitle>
                <span className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent-foreground">
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                  <span className="font-mono tabular-nums">+12.4%</span>
                </span>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground">
                vs. prior 7 days. Source: Amazon SP-API · refreshed 6m ago.
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="secondary" size="sm">
                Open dashboard
              </Button>
            </CardFooter>
          </Card>

          <Card className="col-span-12 md:col-span-8">
            <CardHeader>
              <CardTitle>Top ASINs by contribution</CardTitle>
              <CardDescription>
                Placeholder data. Numeric columns are right-aligned and use
                tabular-nums.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ASIN</TableHead>
                    <TableHead className="text-right">Units</TableHead>
                    <TableHead className="text-right">Revenue</TableHead>
                    <TableHead className="text-right">ACoS</TableHead>
                    <TableHead className="text-right">TACoS</TableHead>
                    <TableHead className="text-right">Contribution</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.asin}>
                      <TableCell className="font-mono text-xs">
                        {r.asin}
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">
                        {compactNum.format(r.units)}
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">
                        {currency.format(r.revenue)}
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">
                        {percent(r.acos)}
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">
                        {percent(r.tacos)}
                      </TableCell>
                      <TableCell
                        className={
                          "text-right font-mono tabular-nums " +
                          (r.contribution < 0
                            ? "text-destructive"
                            : "")
                        }
                      >
                        {currency.format(r.contribution)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableCaption>
                  Source: internal contribution model · placeholder rows.
                </TableCaption>
              </Table>
            </CardContent>
          </Card>

          <Card className="col-span-12">
            <CardHeader>
              <CardTitle>Dialog demo — irreversible action</CardTitle>
              <CardDescription>
                Modals are reserved for context switches or irreversible
                actions. This one confirms a repricer push.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Push repricer changes</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Push repricer to Seller Central?</DialogTitle>
                    <DialogDescription>
                      This will update 42 listings. Prices become live within
                      15 minutes. This action cannot be undone from Bispoke.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="ghost">Cancel</Button>
                    <Button variant="destructive">Push changes</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        </div>
      </section>

      <footer className="border-t bg-background">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between px-4 py-6 text-xs text-muted-foreground md:px-6">
          <span>bispoke-design-system · v0 tokens live at /docs/design-system.md</span>
          <span className="font-mono tabular-nums">rev. 2026-07-21</span>
        </div>
      </footer>
    </main>
  )
}
