"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import CreateEventDialog from "@/components/fragments/dashboard/dialogs/CreateEventDialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { getEvents } from "@/app/actions/dashboard/event";

export default function EventSection({ initialEventState }: any) {
  const [loading, setLoading] = useState(true)
  const [events, setEvents] = useState<Array<EventDTO>>([])
  const [eventTypeState, setEventTypeState] = useState({
    value: "all",
    type: ["all", "my event", "join event"]
  })

  useEffect(() => {
    getEvents()
      .then((e) => setEvents(e))
      .then(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <>
        <div>Loading</div>
        <section className="px-6 py-3 flex flex-col-reverse md:flex-row md:justify-between">
          {(!events.length) && (
            <ToggleGroup variant="outline" value={eventTypeState.value} spacing={2} type="single">
              {eventTypeState.type.map((e) => {
                return (
                  <ToggleGroupItem key={e} className="capitalize cursor-pointer" onClick={() => setEventTypeState({ value: e, type: eventTypeState.type })} value={e}>{e}</ToggleGroupItem>
                )
              })}
            </ToggleGroup>
          )}
          <div className="flex gap-3">
            <CreateEventDialog />
            <Button variant="secondary">Join Event</Button>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="px-6 py-3 flex flex-col-reverse md:flex-row md:justify-between">
        {(!events.length) && (
          <ToggleGroup variant="outline" value={eventTypeState.value} spacing={2} type="single">
            {eventTypeState.type.map((e) => {
              return (
                <ToggleGroupItem key={e} className="capitalize cursor-pointer" onClick={() => setEventTypeState({ value: e, type: eventTypeState.type })} value={e}>{e}</ToggleGroupItem>
              )
            })}
          </ToggleGroup>
        )}
        <div className="flex gap-3">
          <CreateEventDialog />
          <Button variant="secondary">Join Event</Button>
        </div>
      </section>
      {
        (!events.length) ? (
          <section className="size-full flex items-center justify-center">
            <h3>Your event is empty!</h3>
          </section>
        ) : (
          <section className="w-full px-6 py-3">
            <ul className="grid lg:grid-cols-4 lg:gap-6">
              {events.map((e) => {
                return (
                  <li key={e.id}>
                    <Card className="gap-0 p-0 h-full">
                      <CardContent className="aspect-video p-0 m-0">
                      </CardContent>
                      <CardHeader className="border-t py-3">
                        <CardTitle>{e.name}</CardTitle>

                        {e.description && (
                          <CardDescription>{e.description}</CardDescription>
                        )}
                      </CardHeader>
                    </Card>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      }
    </>
  )
}
