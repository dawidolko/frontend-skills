export const AddAddress = ({ children }) => (
  <>
    <DialogContent>
      <DialogHeader>
        <DialogTitle className="sr-only">Add an address</DialogTitle>
      </DialogHeader>
      <AddressForm />
    </DialogContent>
    <DialogContent aria-label="Search">
      <input name="q" />
    </DialogContent>
    <DialogContent>{children}</DialogContent>
    <DialogContent>
      <AddressPanel />
    </DialogContent>
  </>
)
