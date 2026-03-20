import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from '@/pages/homepage/header'
import { Footer } from '@/pages/homepage/footer'
import { HomePage } from '@/pages/homepage'
import { ProductPage } from '@/pages/product'
import { SolutionPage } from '@/pages/solution'
import { ResourcesPage } from '@/pages/resources'
import { SignInPage } from '@/pages/sign-in'
import { SignUpPage } from '@/pages/sign-up'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background overflow-x-hidden w-full">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/solution" element={<SolutionPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
