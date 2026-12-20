import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Controller('cart')
export class CartController {
  constructor(private readonly cart: CartService) {}

  @Get()
  getCart() {
    return this.cart.getCart();
  }

  @Post('items')
  addItem(@Body() dto: AddToCartDto) {
    return this.cart.addItem(dto.productId, dto.quantity);
  }

  @Patch('items/:productId')
  updateItem(@Param('productId', ParseIntPipe) productId: number, @Body() dto: UpdateCartItemDto) {
    return this.cart.updateItem(productId, dto.quantity);
  }

  @Delete('items/:productId')
  removeItem(@Param('productId', ParseIntPipe) productId: number) {
    return this.cart.removeItem(productId);
  }

  @Delete()
  clear() {
    return this.cart.clear();
  }
}
