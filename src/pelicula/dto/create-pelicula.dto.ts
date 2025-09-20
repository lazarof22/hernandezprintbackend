import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreatePeliculaDto {
    @IsString()
    @IsNotEmpty()
    titulo: string;
    @IsString()
    @IsNotEmpty()
    imagen: string;
    @IsNumber()
    @IsNotEmpty()
    año: number;
    @IsNumber()
    @IsNotEmpty()
    duracion: number;
    @IsString()
    @IsNotEmpty()
    pais: string;
    @IsString()
    @IsNotEmpty()
    director: string;
    @IsString()
    @IsNotEmpty()
    genero: string;
    @IsString()
    @IsNotEmpty()
    sinopsis: string;
}
