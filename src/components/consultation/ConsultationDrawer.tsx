import { ConsultationForm } from "./ConsultationForm";
/** Content for the existing shared Panel, not a second dialog manager. */
export function ConsultationDrawer() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto pb-[max(24px,env(safe-area-inset-bottom))] pr-1">
      <p className="mb-6 text-base leading-relaxed text-espresso/75">
        Ostavite svoje kontakt podatke i navedite kako možemo da vam pomognemo.
      </p>
      <ConsultationForm />
    </div>
  );
}
