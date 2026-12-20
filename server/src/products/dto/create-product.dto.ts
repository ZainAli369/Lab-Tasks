import { ArrayMaxSize, ArrayMinSize, IsArray, IsHexColor, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(3)
  @ArrayMaxSize(3)
  @IsHexColor({ each: true })
  colors?: [string, string, string];

  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;
}
