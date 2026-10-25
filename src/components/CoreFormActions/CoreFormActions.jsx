import { CoreButton } from "../CoreButton/CoreButton.jsx";

/**
 * The Cancel/Save (or Cancel/Create, ...) button pair every form/dialog
 * footer in this app ends up hand-assembling from two CoreButtons —
 * TenantOnboardingPage's own `.tob-actions` row and a tenant-edit modal
 * footer both needed this exact pattern. Returns a fragment (no wrapping
 * element) so it drops straight into either a CoreModal's `footer` prop
 * (which already applies flex/justify-end) or a page's own actions row.
 */
export function CoreFormActions({
  onCancel,
  onConfirm,
  cancelLabel = "Cancel",
  confirmLabel = "Save",
  cancelVariant = "secondary",
  confirmVariant = "primary",
  confirmType = "button",
  confirmDisabled = false,
  confirmLoading = false,
  confirmTitle,
}) {
  return (
    <>
      <CoreButton type="button" variant={cancelVariant} onClick={onCancel}>
        {cancelLabel}
      </CoreButton>

      <CoreButton
        type={confirmType}
        variant={confirmVariant}
        onClick={confirmType === "button" ? onConfirm : undefined}
        disabled={confirmDisabled}
        loading={confirmLoading}
        title={confirmTitle}
      >
        {confirmLabel}
      </CoreButton>
    </>
  );
}
