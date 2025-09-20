import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Producto extends Document {
  @Prop({
    required: true,
    type: {
      data: Buffer,  // Datos binarios de la imagen
      contentType: String, // Tipo MIME (ej. 'image/jpeg', 'image/png')
      filename: String // Nombre original del archivo
    }
  })
  imagenProducto: {
    data: Buffer;
    contentType: string;
    filename: string;
  };

  @Prop({ required: true, type: String })
  descripcion: string;

  @Prop({ required: true, type: Number, min: 0 })
  precio: number;
}

export const ProductoSchema = SchemaFactory.createForClass(Producto);