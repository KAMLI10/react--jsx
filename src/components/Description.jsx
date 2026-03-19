
import React from 'react';
import { product } from '../product';

export default function Description() {
  return <p className="product-description">{product.description}</p>;
}