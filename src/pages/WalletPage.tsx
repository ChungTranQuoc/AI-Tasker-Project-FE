import { Button } from '@/components/ui/button';
import { ROUTES } from '@/models/routePath';

import { useNavigate } from 'react-router-dom'

function WalletPage() {

    const navigate = useNavigate();

  return (
    <div>
        cleick day ne
      <Button
      onClick={() => navigate(`/${ROUTES.SEPAY_PAYMENT_SANDBOX_PAGE}`)}
      >
        click
      </Button>
    </div>
  )
}

export default WalletPage
