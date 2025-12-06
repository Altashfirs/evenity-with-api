"use client"

import { IoIosNotificationsOutline } from "react-icons/io";
import { MdOutlineTask } from "react-icons/md";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/fragments/dashboard/Navbar";
import useNavbarHeight from "@/hooks/useNavbarHeight";
import EventSection from "@/components/fragments/dashboard/EventSection";
import { useEffect, useState } from "react";
import { getEvents } from "../actions/dashboard/event";
import { EventDTO } from "@/domain/event/event.dto";

export default function DashboardPage() {
  const { navbarRef, navbarHeight } = useNavbarHeight()
  const [loading, setLoading] = useState(true)
  const [events, setEvents] = useState<Array<EventDTO>>([])

  useEffect(() => {
    getEvents()
      .then((e) => setEvents(e))
      .then(() => setLoading(false))
  }, [])

  return (
    <div>
      <Navbar ref={navbarRef} />

      <div className="flex flex-col md:flex-row h-full" style={{ minHeight: `calc(100vh - ${navbarHeight}px)` }}>
        <div className="flex-5">
          <EventSection />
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
