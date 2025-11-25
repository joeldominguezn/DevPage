import { useForm } from "react-hook-form"
import ErrorMessage from "./ErrorMessage"
import slugify from "react-slugify"
import { useMutation } from "@tanstack/react-query"
import { searchByHnadle } from "../api/DevPageApi"
import { Link } from "react-router-dom"

export default function Searchform() {
    const {register, formState: {errors}, handleSubmit, watch} = useForm({
        defaultValues: {
            handle:""
        }
    })
    const searchHandle = useMutation({
        mutationFn: searchByHnadle,
        retry:0
    })
    const handle = watch("handle")
    const getslug = (e: string) => slugify(e)
    const handleSearch = () => {
        const slug = getslug(handle)
        searchHandle.mutate(slug)
    }
    const getRest = (e: string) => e.split(" ").slice(1).join(" ")
    const getHandle = (e: string) => e.split(" ")[0] 
    return (
        <form
            onSubmit={handleSubmit(handleSearch)}
            className="space-y-5">
            <div className="relative flex items-center  bg-white  px-2">
                <label
                    htmlFor="handle"
                >devpage.com/</label>
                <input
                    type="text"
                    id="handle"
                    className="border-none bg-transparent p-2 focus:ring-0 flex-1"
                    placeholder="elonmusk, zuck, jeffbezos"
                    {...register("handle", {
                        required: "Un Nombre de Usuario es obligatorio",
                    })}
                />

            </div>
            {errors.handle && (
                <ErrorMessage>{errors.handle.message}</ErrorMessage>
            )}

            <div className="mt-10">
                {searchHandle.isPending && <p className="text-center">Cargando</p>}
                {searchHandle.error && <p className="text-red-600 font-black text-center">{searchHandle.error.message}</p>}
                {searchHandle.data && 
                    <p className="text-slate-600 font-black text-center">
                        <span className="text-lime-500">{getHandle(searchHandle.data)}</span> {getRest(searchHandle.data)} ir a
                        <Link to={"/auth/register"} className="text-cyan-600" state={{handle:getslug(handle)}}> Registro</Link>
                    </p>
                }
            </div>

            <input
                type="submit"
                className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
                value='Obtener mi DevTree'
            />
        </form>
    )
}