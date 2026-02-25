import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";

export default function DonationModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useTranslation();

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-white p-6 shadow-lg sm:rounded-xl">
          <div className="flex flex-col space-y-1.5 text-center sm:text-left">
            <Dialog.Title className="text-lg font-semibold leading-none tracking-tight">
              {t("donation.title")}
            </Dialog.Title>
          </div>
          <Dialog.Close asChild>
            <button className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-slate-100 data-[state=open]:text-slate-500">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </button>
          </Dialog.Close>

          <Tabs.Root defaultValue="kaspi" className="w-full mt-4">
            <Tabs.List className="inline-flex h-10 items-center justify-center rounded-md bg-slate-100 p-1 text-slate-500 w-full mb-4">
              <Tabs.Trigger
                value="kaspi"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm w-1/2"
              >
                {t("donation.kaspi")}
              </Tabs.Trigger>
              <Tabs.Trigger
                value="bank"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-sm w-1/2"
              >
                {t("donation.bank")}
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="kaspi" className="mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
              <div className="flex flex-col items-center justify-center p-6 border rounded-lg bg-slate-50">
                <div className="w-48 h-48 bg-slate-200 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-slate-400 font-mono">QR CODE PLACEHOLDER</span>
                </div>
                <p className="text-center text-sm text-slate-600">{t("donation.kaspiDesc")}</p>
              </div>
            </Tabs.Content>

            <Tabs.Content value="bank" className="mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
              <div className="p-6 border rounded-lg bg-slate-50">
                <pre className="text-sm font-mono text-slate-700 whitespace-pre-wrap">
                  {t("donation.bankDesc")}
                </pre>
              </div>
            </Tabs.Content>
          </Tabs.Root>

          <div className="mt-6 text-center text-sm italic text-slate-500 border-t pt-4">
            {t("donation.quote")}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
