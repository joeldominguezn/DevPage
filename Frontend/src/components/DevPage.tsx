import { Link, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import NavigationTabs from "./NavigationTabs";
import { SocialNet, User } from "../types";
import { useEffect, useState } from "react";
import DevPageLink from "./DevPageLink";
import {DndContext, DragEndEvent, closestCenter} from "@dnd-kit/core"
import {SortableContext, arrayMove, verticalListSortingStrategy} from "@dnd-kit/sortable"
import { useQueryClient } from "@tanstack/react-query";
import Header from "./Header";

type DevPageProps = {
    data: User
}

export default function DevPage({data} : DevPageProps) {
    const [enabledLinks,setEnabledLinks] = useState<SocialNet[]>(JSON.parse(data.links).filter((item: SocialNet) => item.enabled))
    useEffect(()=>{
        setEnabledLinks(JSON.parse(data.links).filter((item: SocialNet) => item.enabled))
    },[data])
    const queryClient = useQueryClient()
    const handleDragEnd = (e: DragEndEvent) => {
        const {active, over} = e
        if(over && over.id)
        {
            const prevIndex = enabledLinks.findIndex(link => link.id === active.id)
            const newIndex = enabledLinks.findIndex(link => link.id === over.id)
            const move = arrayMove(enabledLinks,prevIndex,newIndex)
            setEnabledLinks(move)
            const disableds: SocialNet[] = JSON.parse(data.links).filter((item: SocialNet) => !item.enabled)
            const newmove = move.concat(disableds)
            queryClient.setQueryData(['user'],(prevData: User)=>(
                {...prevData,links:JSON.stringify(newmove)}
            ))
        }
    }
    return (
        <>
            <Header />
            <div className="bg-gray-100  min-h-screen py-10">
                <main className="mx-auto max-w-5xl p-10 md:p-0">

                    <NavigationTabs />
                    <div className="flex justify-end">
                        <Link
                            className="font-bold text-right text-slate-800 text-2xl"
                            to={`/${data.handle}`}
                            target="_blank"
                            rel="noreferrer noopener"
                        >Visitar Mi Perfil: {data.handle}</Link>
                    </div>

                    <div className="flex flex-col md:flex-row gap-10 mt-10">
                        <div className="flex-1 ">
                            <Outlet />
                        </div>
                        <div className="w-full md:w-96 bg-slate-800 px-5 py-10 space-y-6">
                            <p className="text-5xl text-center text-white font-bold">{data.handle}</p>
                            {data.image && <img src={data.image} alt="ImagenPerfil" className="mx-auto max-w-[250px]" />}
                            <p className="text-lg text-center font-black text-white">{data.description}</p>
                            <DndContext
                                collisionDetection={closestCenter}
                                onDragEnd={handleDragEnd}
                            >
                                <div className="mt-20 flex flex-col gap-5">
                                    <SortableContext
                                        strategy={verticalListSortingStrategy}
                                        items={enabledLinks}
                                    >
                                        {
                                            enabledLinks.map(link=>(
                                                <DevPageLink key={link.name} link={link}/>
                                            ))
                                        }
                                    </SortableContext>
                                </div>
                            </DndContext>
                        </div>
                    </div>
                </main>
            </div>
            <Toaster position="top-right" />
        </>
    )
}