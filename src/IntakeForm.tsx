import { FilloForm, type FormSchema } from "@usefillo/react";
import starter from "../starter-form.json";

const formId = import.meta.env.VITE_FILLO_FORM_ID?.trim();
const formTheme = { colorScheme: "auto" as const };

export function IntakeForm() {
  return (
    <section className="form-card" aria-label="Client intake">
      <div className="form-heading">
        <div>
          <p className="form-kicker">Project details</p>
          <h1>What do you need?</h1>
        </div>
        <span>
          <i aria-hidden="true" />
          About 4 minutes
        </span>
      </div>

      {formId ? (
        <FilloForm formId={formId} showTitle={false} theme={formTheme} />
      ) : (
        <>
          <aside className="setup" role="status">
            <strong>Preview mode</strong>
            <span>Set <code>VITE_FILLO_FORM_ID</code> to your published form ID to collect responses and files.</span>
          </aside>
          <FilloForm
            form={starter.schema as FormSchema}
            renderOnly
            showTitle={false}
            theme={formTheme}
            renderSuccess={() => (
              <div className="preview-success">
                <span aria-hidden="true">✓</span>
                <h3>Preview finished</h3>
                <p>Your answers stayed in this preview.</p>
              </div>
            )}
          />
        </>
      )}
    </section>
  );
}
