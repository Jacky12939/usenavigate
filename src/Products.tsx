import React from "react";
import { useNavigate } from "react-router-dom";


export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

const products: Product[] = [
  { id: 1, name: "Ordinateur Portable", price: 1200, description: "Un PC performant pour le travail et le gaming." },
  { id: 2, name: "Smartphone", price: 800, description: "Un téléphone rapide avec un grand écran." },
  { id: 3, name: "Casque Audio", price: 150, description: "Casque confortable avec un son clair." },
];

const Products: React.FC = () => {
  const navigate = useNavigate();

  const goToProduct = (id: number) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Liste des Produits</h1>
      <ul className="space-y-4">
        {products.map((product) => (
          <li key={product.id}>
            <button
              onClick={() => goToProduct(product.id)}
              className="w-full text-left p-4 bg-blue-100 hover:bg-blue-200 rounded shadow transition"
            >
              <span className="font-semibold">{product.name}</span> - ${product.price}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;