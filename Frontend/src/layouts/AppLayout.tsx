import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/DevPageApi";
import DevPage from "../components/DevPage";

export default function AppLayout() {
    const { data, isLoading, isError } = useQuery({
        queryFn: getUser,
        queryKey: ['user'],
        retry:2,
        refetchOnWindowFocus: false,
    })
    if(isLoading) return "Cargando..."
    if(isError) return <Navigate to={'/auth/login'}/>
    if(data) return <DevPage data={data}/>
}