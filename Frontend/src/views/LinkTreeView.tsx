import { useEffect, useState } from "react"
import { social } from "../data/social"
import DevPageInput from "../components/DevPageInput"
import { isValidURL } from "../utils"
import { toast } from "sonner"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProfile } from "../api/DevPageApi"
import { SocialNet, User } from "../types"

export default function LinkTreeView() {
  const [socialLinks, setSocialLinks] = useState(social)

  const queryClient = useQueryClient()

  const user: User = queryClient.getQueryData(["user"])!

  const { mutate } = useMutation({
    mutationFn: updateProfile,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: () => {
      toast.success("Actualizado Correctamente")
    }
  })

  useEffect(()=>{
    const updatedData = socialLinks.map(item=>{
      const userData = JSON.parse(user.links).find((link: SocialNet) => link.name === item.name)
      if(userData)
      {
        return {...item, url: userData.url, enabled: userData.enabled}
      }
      return item
    })
    setSocialLinks(updatedData)
  },[])

  const handleURLChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedLinks = socialLinks.map(item=>
      item.name===e.target.name?{...item,url:e.target.value}:item
    )
    setSocialLinks(updatedLinks)
  }

  const links: SocialNet[] = JSON.parse(user.links) 

  const handleEnableLink = (nameLink: string) => {
    const updatedLinks = socialLinks.map(item=>{
      if(item.name===nameLink){
        if(isValidURL(item.url)){
          return {...item,enabled:!item.enabled}
        }
        toast.error("URL no válida")
      }
      return item
    }
    )
    setSocialLinks(updatedLinks)
    let updatedItems: SocialNet[] = []
    const selectSocialNet = updatedLinks.find(link => link.name === nameLink)
    const id = links.filter(link => link.id).length + 1 
    if(selectSocialNet?.enabled)
    {
      if(links.some(link => link.name === nameLink)){
        updatedItems = links.map(link => 
          link.name === nameLink?
          {
            ...link,
            id
          }:
          link
        )
      }else {
        const newItem = {
          ...selectSocialNet,
          id
        }
        updatedItems = [...links, newItem]
      }
    } else {
      const index = links.findIndex(link => link.name === nameLink)
      updatedItems = links.map(link => {
        if(link.name === nameLink)
        {
          return {
            ...link,
            id: 0,
            enabled: false
          }
        } else if(link.id > index && (index !== 0 && link.id === 1)){
          return {
            ...link,
            id: link.id - 1
          }
        }
        return link
      })
    }

    queryClient.setQueryData(['user'],(prevData: User)=>(
      {...prevData,links:JSON.stringify(updatedItems)}
    ))
  }

  return (
    <>
      <div className=" space-y-5">
        {
          socialLinks.map(item => (
            <DevPageInput
              key={item.name}
              item={item}
              handleURLChange={handleURLChange}
              handleEnableLink={handleEnableLink}
            />
          ))
        }
        <button
        className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold"
        onClick={()=>mutate(queryClient.getQueryData(["user"])!)}
        >Guardar Cambios</button>
      </div>
    </>
  )
}