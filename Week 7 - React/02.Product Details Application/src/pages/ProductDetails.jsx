import {useParams, Link} from 'react-router-dom'
import products from '../data/products'

function ProductDetails() {

    const { id } = useParams()

    const product = products.find(
        (item) => item.id === Number(id)
    )

    if (!product) {
    return <h1 className="text-center text-2xl mt-10">Product Not Found</h1>
  }

  return (
    <div className="min-h-screen bg-gray-100 px-8 py-10">

      <Link
        to="/"
        className="text-purple-600 font-semibold hover:underline"
      >
        ← Back to Products
      </Link>


    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8 mt-8 grid grid-cols-1 md:grid-cols-2 gap-10">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-fit-cover rounded-lg"
        />

        <div>

          <p className="text-purple-600 font-semibold mb-2">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-2xl font-bold text-purple-600 mb-5">
            ₹{product.price.toLocaleString('en-IN')}
          </p>

          <p className="text-gray-600 leading-7 mb-6">
            {product.description}
          </p>

          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700">
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails







