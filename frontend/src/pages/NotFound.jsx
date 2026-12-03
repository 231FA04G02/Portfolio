import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
      <p className="text-2xl font-semibold text-white mb-2">Page Not Found</p>
      <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary">Go Back Home</Link>
    </div>
  )
}

export default NotFound
