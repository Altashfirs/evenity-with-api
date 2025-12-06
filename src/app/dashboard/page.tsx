"use client"

import { IoIosNotificationsOutline } from "react-icons/io";
import { MdOutlineTask } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useState } from "react";
import Navbar from "@/components/fragments/dashboard/Navbar";
import useNavbarHeight from "@/hooks/useNavbarHeight";

export default function DashboardPage() {
  const [eventTypeState, setEventTypeState] = useState({
    value: "all",
    type: ["all", "my event", "join event"]
  })

  const { navbarRef, navbarHeight } = useNavbarHeight()


  return (
    <div>
      <Navbar ref={navbarRef} />

      <div className="flex flex-col md:flex-row h-full" style={{ minHeight: `calc(100vh - ${navbarHeight}px)` }}>
        <div className="flex-5">
          <section className="px-6 py-3 flex flex-col-reverse md:flex-row md:justify-between">
            {(1 !== 1) && (
              <ToggleGroup variant="outline" value={eventTypeState.value} spacing={2} type="single">
                {eventTypeState.type.map((e) => {
                  return (
                    <ToggleGroupItem key={e} className="capitalize cursor-pointer" onClick={() => setEventTypeState({ value: e, type: eventTypeState.type })} value={e}>{e}</ToggleGroupItem>
                  )
                })}
              </ToggleGroup>
            )}
            <div className="flex gap-3">
              <Button>Create Event</Button>
              <Button variant="secondary">Join Event</Button>
            </div>
          </section>
          {(1 === 1) ? (
            <section className="size-full flex items-center justify-center">
              <h3>Your event is empty!</h3>
            </section>
          ) : (
            <section className="w-full px-6 py-3">
              <ul className="grid lg:grid-cols-4 lg:gap-6">
                <li>
                  <Card className="gap-0 p-0">
                    <CardContent className="aspect-video p-0 m-0">
                    </CardContent>
                    <CardHeader className="border-t py-3">
                      <CardTitle>Stembayo HUT 50</CardTitle>
                      <CardDescription>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit, pariatur.</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              </ul>
            </section>
          )}

        </div>

        <div className="flex-2 lg:border-l">
          <div>
            <div className="border-b py-2">
              <header className="text-lg font-medium flex items-center gap-1 px-6">
                <MdOutlineTask className="size-5" />
                Tasks
              </header>
            </div>
            <ul className="px-6 py-3 flex flex-col gap-3">
              <li>
                <Card className="py-5">
                  <CardHeader className="px-3">
                    <CardTitle>Mengambil Nilai Uts</CardTitle>
                    <CardDescription>Hut Stembayo 50</CardDescription>
                  </CardHeader>
                </Card>
              </li>
              <li>
                <Card className="py-5">
                  <CardHeader className="px-3">
                    <CardTitle>Membuat surat rekomendasi himpunan</CardTitle>
                    <CardDescription>Hut Stembayo 50</CardDescription>
                  </CardHeader>
                </Card>
              </li>
              <li>
                <Card className="py-5">
                  <CardHeader className="px-3">
                    <CardTitle>Mengambil Nilai Uts</CardTitle>
                    <CardDescription>Hut Stembayo 50</CardDescription>
                  </CardHeader>
                </Card>
              </li>
              <li>
                <Card className="py-5">
                  <CardHeader className="px-3">
                    <CardTitle>Mengambil Nilai Uts</CardTitle>
                    <CardDescription>Hut Stembayo 50</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            </ul>
          </div>
          <div>
            <div className="border-y py-2 mt-5">
              <header className="text-lg font-medium flex items-center gap-1 px-6">
                <IoIosNotificationsOutline className="size-5" />
                Notifications
              </header>
            </div>
            <ul>
              <li>hello</li>
              <li>world</li>
            </ul>
          </div>
        </div>
      </div>
    </div >
  )
}
