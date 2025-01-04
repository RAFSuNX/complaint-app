import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui/Button';

export function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-bd-green py-12 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Voice Your Concerns
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-7 sm:leading-8 text-gray-100">
            Submit and track complaints about government services. We ensure your voice is heard while maintaining your privacy and security.
          </p>
          <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-x-6">
            <Link to="/submit" className="w-full sm:w-auto">
              <Button 
                variant="secondary" 
                size="lg"
                className="w-full sm:w-auto font-semibold"
              >
                Submit a Complaint
              </Button>
            </Link>
            <Link to="/track" className="w-full sm:w-auto">
              <Button 
                variant="outline"
                size="lg"
                className="w-full sm:w-auto font-semibold text-white border-white hover:bg-white/10"
              >
                Track Complaint
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}