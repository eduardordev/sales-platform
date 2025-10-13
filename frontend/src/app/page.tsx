import { ProductGrid } from '../components/organisms/ProductGrid';
import { ClientCartProvider } from '../components/providers/ClientCartProvider';
import { CartButton } from '../components/molecules/CartButton';
import { Filters } from '../components/molecules/Filters';
import { PageLoader } from '../components/atoms/Loader';

// Server Component - se ejecuta en el servidor (SSR)
export default async function Home() {
  try {
    // Fetch productos en el servidor
    const response = await fetch('https://fakestoreapi.com/products', {
      next: { revalidate: 3600 } // Cache por 1 hora
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    
    const products = await response.json();
    
    return (
      <ClientCartProvider>
        <div className="min-h-screen bg-gray-100">
          {/* Header */}
          <header className="bg-white fixed top-0 left-0 right-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-6">
                <div className="flex items-center">
                  <div className="text-2xl font-bold text-black">+</div>
                  <h1 className="text-2xl font-bold text-black ml-2">
                    promociones™
                  </h1>
                </div>
                
                <nav className="hidden md:flex space-x-8">
                  <a href="#" className="text-black font-medium border-b-2 border-black pb-1">Tienda</a>
                  <a href="/orders" className="text-gray-600 hover:text-black">Pedidos</a>
                </nav>
                
                <div className="flex items-center space-x-6">
                  <CartButton />
                  
                  <a 
                    href="/orders" 
                    className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors"
                  >
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-sm font-medium">Mi cuenta</span>
                  </a>
                </div>
              </div>
            </div>
          </header>

          {/* Search Filters */}
          <section className="bg-white pt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <Filters products={products} onFilterChange={() => {}} />
            </div>
          </section>

          <div className="bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <ProductGrid products={products} />
            </div>
          </div>
        </div>
      </ClientCartProvider>
    );
  } catch (error) {
    console.error('Error fetching products:', error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl text-gray-600">Error cargando productos...</div>
      </div>
    );
  }
}
