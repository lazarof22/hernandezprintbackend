import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from 'mongoose'

export type PeliculaDocument = HydratedDocument<Pelicula>;

@Schema()
export class Pelicula {
    @Prop({ required: true })
    titulo: string;

    @Prop({ required: true })
    imagen: string;

    @Prop({ required: true })
    año: number;

    @Prop({ required: true })
    duracion: number;

    @Prop({ required: true })
    pais: string;

    @Prop({ required: true })
    director: string;

    @Prop({ required: true })
    genero: string;

    @Prop({ required: true })
    sinposis: string;
}

export const PeliculaSchema = SchemaFactory.createForClass(Pelicula);