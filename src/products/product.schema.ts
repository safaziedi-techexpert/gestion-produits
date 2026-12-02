import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, unique: true })
  name: string;
  @Prop({ required: true, default: 0, min: 0 })
  price: number;
  @Prop({ enum: ['food', 'tech'], default: 'tech' })
  category: string;
}

export const productschema = SchemaFactory.createForClass(Product);
