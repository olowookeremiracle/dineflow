import Container from '../../components/layout/Container.jsx'
import Button from '../../components/ui/Button.jsx'

export default function EmptyCart() {
  return (
    <Container className="flex flex-col items-center py-20 text-center md:py-28">
      <p className="label text-muted">Your order</p>
      <h1 className="mt-3 text-h1">Nothing on the table yet.</h1>
      <p className="mt-4 measure-body text-body text-muted">
        Browse the menu and add a dish — your order stays here until you send it.
      </p>
      <Button to="/menu" size="lg" className="mt-8">
        Browse the menu
      </Button>
    </Container>
  )
}
