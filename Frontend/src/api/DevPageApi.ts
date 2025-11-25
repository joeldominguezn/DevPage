import api from "../config/axios"
import { isAxiosError } from "axios"
import { User, UserHandle } from "../types"

export async function getUser() {
    try {
        const {data} = await api.get<User>("/user")
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response)
        {
            console.log(error.response.data.error)
        }
    }
}
export async function updateProfile(formData: User) {
    try {
        const {data} = await api.patch<string>("/update",formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response)
        {
            throw new Error(error.response.data.error)
        }
    }
}
export async function uploadImage(files: File)
{
    let formData = new FormData()
    formData.append("file",files)
    try {
        const {data: {image} } : {data:{image:string}} = await api.post("/user/image",formData)
        return image
    } catch (error) {
        if(isAxiosError(error) && error.response)
        {
            throw new Error(error.response.data.error)
        }
    }
}
export async function getUserByHnadle(handle: string)
{
    try {
        const {data} = await api<UserHandle>(`/${handle}`)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response)
        {
            throw new Error(error.response.data.error)
        }
    }
}

export async function searchByHnadle(handle: string)
{
    try {
        const {data} = await api.post<string>("/search", {
            handle
        })
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response)
        {
            throw new Error(error.response.data.error)
        }
    }
}
