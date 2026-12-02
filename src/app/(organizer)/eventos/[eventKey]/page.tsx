import { EventDataContainer } from '../components/EventDataContainer'

export default async function EditEventPage({ params }: PageProps<'/eventos/[eventKey]'>) {
  const { eventKey } = await params
  return <EventDataContainer eventKey={eventKey} />
}
