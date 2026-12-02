import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreateProdutoDto {
  @ApiProperty({ example: 'Suco de Uva' })
  @IsString({ message: 'O nome deve ser um texto' })
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @MinLength(2, { message: 'O nome precisa ter ao menos 2 letras' })
  nome!: string;

  @ApiProperty({ example: 6.0 })
  @IsNotEmpty({ message: 'O preço é obrigatório' })
  @IsNumber({}, { message: 'O preço deve ser um número' })
  @IsPositive({ message: 'O preço deve ser maior que zero' })
  preco!: number;

  @ApiProperty({ example: 10 })
  @IsNotEmpty({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade deve ser um número inteiro' })
  @Min(0, { message: 'A quantidade não pode ser negativa' })
  quantidade!: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty({ message: 'A categoria é obrigatória' })
  @IsInt({ message: 'O id da categoria deve ser um número inteiro' })
  categoriaId!: number;
}
