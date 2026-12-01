import { ConfirmationPage } from '../../../views/Confirmation'

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ConfirmationPage id={id} />
}
