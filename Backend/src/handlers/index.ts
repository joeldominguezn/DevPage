import User from "../models/User"
import { Request, Response } from "express"
import { hashPassword, checkPassword } from "../utils/auth"
import slug from "slug"
import { generateJWT } from "../utils/jwt"
import formidable from "formidable"
import {v4 as uuid} from "uuid"
import cloudinaryconfig from "../config/cloudinary"


export const createAccount = async (req: Request,res: Response)=>{
    try{
        const { email, password} = req.body
        const userExist = await User.findOne({email})
        if(userExist)
        {
            const error = new Error('El usuario ya existe')
            res.status(409).json({error: error.message})
            return
        }
        const handle = slug(req.body.handle)
        const handleExist = await User.findOne({handle})
        if(handleExist)
        {
            console.log('El handle ya existe')
            const error = new Error('El handle ya existe')
            res.status(409).json({error: error.message})
            return
        }
        const user = new User(req.body)
        const hash = await hashPassword(password)
        user.password = hash
        user.handle = handle
        await user.save()
        res.status(201).json('Usuario creado correctamente')
        return
    } catch (error){
        const sererror = new Error('Error interno del servidor')
        res.status(500).json({error: sererror.message})
        return
    }
}

export const login = async (req: Request,res: Response)=>{
    try {
        const { email, password} = req.body
        const userExist = await User.findOne({email})
        if(!userExist)
        {
            console.log('El usuario no existe')
            const error = new Error('El usuario no existe')
            res.status(404).json({error: error.message})
            return
        }
        const isValid = await checkPassword(password,userExist.password)
        if(!isValid)
        {
            console.log('Contraseña incorrecta')
            const error = new Error('Contraseña incorrecta')
            res.status(401).json({error: error.message})
            return
        }
        const token = generateJWT({id: userExist._id})
        res.status(200).json(token)
        return
    } catch (error) {
        const sererror = new Error('Error interno del servidor')
        res.status(500).json({error: sererror.message})
        return
    }
}

export const getUser = async (req: Request,res: Response) => {
    res.status(200).json(req.user)
}

export const updateUser = async (req: Request,res: Response) => {
    try {
        const {description, links} = req.body
        const handle = slug(req.body.handle)
        const handleExist = await User.findOne({handle})
        if(handleExist && handleExist.email !== req.user.email)
        {
            console.log('El handle ya existe')
            const error = new Error('El handle ya existe')
            res.status(409).json({error: error.message})
            return
        }
        req.user.description = description
        req.user.handle = handle
        req.user.links = links
        await req.user.save()
        res.status(200).json("Perfil actualizado")
    } catch (error) {
        const _error = new Error("Hubo un error de servidor")
        res.status(500).json({error: _error})
        return
    }
}
interface FormidableFiles {
    file: formidable.File[];
}

interface CloudinaryResult {
    secure_url: string;
}

export const uploadImage = async (req:Request, res:Response)=>{
    const cloudinary = cloudinaryconfig()
    const form = formidable({multiples:false})
    try {
        form.parse(req, (error: Error, fields: formidable.Fields, files: FormidableFiles) => {
            cloudinary.uploader.upload(files.file[0].filepath, { public_id: uuid() }, async (error: Error, result: CloudinaryResult) => {
                if (error) {
                    const uploadError = new Error("Hubo un error al subir la imagen");
                    res.status(500).json({ error: uploadError.message });
                    return;
                }
                if (result) {
                    req.user.image = result.secure_url;
                    await req.user.save();
                    res.json({ image: result.secure_url });
                }
            });
        })
    } catch (e) {
        const error = new Error("Hubo un error de servidor")
        res.status(500).json({error:error})
        return
    }
}

export const getUserByHandle = async (req:Request, res:Response) => {
    try {
        const { handle } = req.params
        const user = await User.findOne({handle: handle}).select("-_id -password -_v -email")
        if(!user)
        {
            const error = new Error("No se ha encontrado el usuario")
            res.status(404).json({error: error.message})
            return
        }
        res.status(200).json(user)
        return
    } catch (e) {
        const error = new Error("Hubo un error de servidor")
        res.status(500).json({error:error})
        return
    }
}

export const searchByHandle = async (req:Request, res:Response) => {
    try {
        const { handle } = req.body
        const userExist = await User.findOne({handle})
        if(userExist)
        {
            const error = new Error(`${handle} ya está registrado`)
            res.status(409).json({error:error.message})
            return 
        }
        res.json(`${handle} está disponible`)
        return
    } catch (e) {
        const error = new Error("Hubo un error de servidor")
        res.status(500).json({error:error})
        return
    }
}