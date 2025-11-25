import { SocialNet } from "../types"
import { CSS } from "@dnd-kit/utilities"
import {useSortable} from "@dnd-kit/sortable"
type DevPageLinkProps = {
    link: SocialNet
}

export default function DevPageLink({link}: DevPageLinkProps) {
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({
        id: link.id
    })
    const style = {
        transform: CSS.Transform.toString(transform),
        transition
    }
    return (
        <li 
            className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg shadow-sm" 
            style={style}
            {...attributes}
            {...listeners}
            ref={setNodeRef}
        >
            <div className="w-12 h-12 bg-cover" style={{ backgroundImage: `url('/social/icon_${link.name}.svg')` }}></div>
            <p className="capitalizae">Vísita Mi: <span className="font-bold">{link.name}</span></p>
        </li>
    )
}