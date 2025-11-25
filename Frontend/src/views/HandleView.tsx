import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import { getUserByHnadle } from "../api/DevPageApi"
import NotFoundView from "./NotFoundView"
import HandleData from "../components/HandleData"

export default function HandleView() {
  const params = useParams()
  const handle = params.handle!
  const {data, isError, isLoading} = useQuery({
    queryFn: ()=>getUserByHnadle(handle),
    queryKey: ['handle',handle],
    retry:0
  })
  if(isLoading) return <div>Cargando...</div>
  if(isError) return <NotFoundView />
  if(data) return <HandleData data={data}/>
}