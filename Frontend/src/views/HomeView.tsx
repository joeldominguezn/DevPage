import Header from "../components/Header";
import Searchform from "../components/Searchform";

export default function HomeView() {
    return (
        <>
            <Header />
            <main className="bg-gray-100 py-10 min-h-screen lg:bg-home bg-no-repeat bg-right-top lg:bg-homexl">
                <div className=" max-w-5xl mx-auto mt-10">
                    <div className="lg:w-1/2 px-10 lg:p-0 space-y-6">
                        <h1 className="text-3xl font-black">
                            Todas tus <span className="text-cyan-400">Redes Sociales </span> en un enlace
                        </h1>
                        <p className="text-slate-800 text-xl">
                            Únete a más de 600 mil developers compartiendo sus redes sociales,
                            comparte tu perfil de GitHub, Youtube, Facebook, Instagram y más
                        </p>
                        <Searchform />
                    </div>
                </div>
            </main>
        </>
    )
}