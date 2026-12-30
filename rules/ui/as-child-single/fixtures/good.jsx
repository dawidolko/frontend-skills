export const Add = ({ trigger }) => (
  <>
    <Dialog.Trigger asChild>
      <button type="button">
        <PlusIcon aria-hidden="true" /> Add address
      </button>
    </Dialog.Trigger>
    <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
    <Dialog.Trigger>
      <PlusIcon aria-hidden="true" /> Add address
    </Dialog.Trigger>
  </>
)
