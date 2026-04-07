import React from "react";
import { useParams, useNavigate } from "react-router-dom";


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

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p className="text-center mt-10 text-red-500">Produit non trouvé.</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="mb-2">Prix : ${product.price}</p>
      <p className="mb-6">{product.description}</p>
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Retour à la liste
      </button>
    </div>
  );
};

export default ProductDetail;
