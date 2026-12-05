import { WebSastaLandingPage } from '@/components/websasta/WebSastaLandingPage';
import { WEBSISTA_SITE } from '@/lib/websasta/config';

export default function WebSastaPage() {
  return <WebSastaLandingPage pageUrl={WEBSISTA_SITE.baseUrl} />;
}
