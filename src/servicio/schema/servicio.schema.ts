import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Servicio extends Document {
  @Prop({
    required: true,
    type: String,
    validate: {
      validator: (value: string) => {
        // Validación simple para verificar que es una URL válida
        return /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/.test(value);
      },
      message: 'Debe proporcionar una URL válida para la imagen'
    }
  })
  imagenProducto: string; // Aquí guardarás el link/URL de la imagen

  @Prop({ 
    required: true, 
  })
  descripcion: string;

  @Prop({ 
    required: true, 
    type: Number, 
    min: 0,
    set: (value: number) => parseFloat(value.toFixed(2)) // Asegura 2 decimales
  })
  precio: number;
}

export const ServicioSchema = SchemaFactory.createForClass(Servicio);