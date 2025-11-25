import { SocialNet, UserHandle } from "../types"

type HandleDataProps = {
    data: UserHandle
}

export default function HandleData({ data }: HandleDataProps) {
    const links: SocialNet[] = JSON.parse(data.links).filter((link: SocialNet) => link.enabled)

    return (
        <div className=" space-y-6 text-white">
            <p className="text-5xl text-center font-black">{data.handle}</p>
            {data.image && <img src={data.image} className="max-w-[250px] mx-auto"/>}
            <p className="text-lg text-center font-bold">{data.description}</p>
            <div className=" mt-20 flex flex-col gap-6">
                {
                    links.length ? 
                    links.map(link=>(
                        <a 
                            href={link.url}
                            className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg shadow-sm"
                            target="_blank"
                            rel="noreferrer noopener"
                            key={link.name}
                        >
                            <div className="w-12 h-12 bg-cover" style={{ backgroundImage: `url('/social/icon_${link.name}.svg')` }}></div>
                            <p className="text-black capitalize font-bold">Visita mi: {link.name}</p>
                        </a>
                    ))
                    :
                    <p className="text-center">No hay enlaces en este perfil</p>
                    
                }
            </div>
        </div>
    )
}