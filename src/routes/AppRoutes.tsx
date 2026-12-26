import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { lazyPage } from '../lib/lazyPage';

// The two ad landing pages ship in the first file, so they open without a
// second download. Every other page loads when it is visited.
import Landing from '../pages/Landing/Landing';
import HereIAm from '../pages/HereIAm/HereIAm';

const Login = lazyPage(() => import('../pages/Login/Login'));
const GalleryLogin = lazyPage(() => import('../pages/Login/GalleryLogin'));
const Register = lazyPage(() => import('../pages/Register/Register'));
const GiftChoice = lazyPage(() => import('../pages/Gift/GiftChoice'));
const Gift = lazyPage(() => import('../pages/Gift/Gift'));
const GiftClaim = lazyPage(() => import('../pages/Gift/GiftClaim'));
const GiftCallback = lazyPage(() => import('../pages/Gift/GiftCallback'));
const DisposableCamera = lazyPage(() => import('../pages/DisposableCamera/DisposableCamera'));
const Flash = lazyPage(() => import('../pages/Flash/Flash'));
const FlashLanding = lazyPage(() => import('../pages/FlashLanding/FlashLanding'));
const FlashRegister = lazyPage(() => import('../pages/FlashRegister/FlashRegister'));
const FlashPlus = lazyPage(() => import('../pages/FlashPlus/FlashPlus'));
const FlashThanks = lazyPage(() => import('../pages/FlashThanks/FlashThanks'));
const Upload = lazyPage(() => import('../pages/Upload/Upload'));
const Gallery = lazyPage(() => import('../pages/Gallery/Gallery'));
const GalleryShowcase = lazyPage(() => import('../pages/GalleryShowcase/GalleryShowcase'));
const GuestLanding = lazyPage(() => import('../pages/Guest/GuestLanding'));
const GuestSelfie = lazyPage(() => import('../pages/Guest/GuestSelfie'));
const GuestUpload = lazyPage(() => import('../pages/Guest/GuestUpload'));
const GuestGallery = lazyPage(() => import('../pages/Guest/GuestGallery'));
const Affiliate = lazyPage(() => import('../pages/Affiliate/Affiliate'));
const AffiliateLogin = lazyPage(() => import('../pages/Affiliate/AffiliateLogin'));
const AffiliateDashboard = lazyPage(() => import('../pages/Affiliate/AffiliateDashboard'));
const Help = lazyPage(() => import('../pages/Help/Help'));
const Terms = lazyPage(() => import('../pages/Terms/Terms'));
const Review = lazyPage(() => import('../pages/Review/Review'));
const Coupon = lazyPage(() => import('../pages/Coupon/Coupon'));
const PaymentCallback = lazyPage(() => import('../pages/PaymentCallback/PaymentCallback'));
const AdminLogin = lazyPage(() => import('../pages/Admin/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const AdminDashboard = lazyPage(() => import('../pages/Admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminUsers = lazyPage(() => import('../pages/Admin/AdminUsers').then((m) => ({ default: m.AdminUsers })));
const AdminEvents = lazyPage(() => import('../pages/Admin/AdminEvents').then((m) => ({ default: m.AdminEvents })));
const AdminCoupons = lazyPage(() => import('../pages/Admin/AdminCoupons').then((m) => ({ default: m.AdminCoupons })));
const AdminCampaigns = lazyPage(() => import('../pages/Admin/AdminCampaigns').then((m) => ({ default: m.AdminCampaigns })));
const AdminReferrals = lazyPage(() => import('../pages/Admin/AdminReferrals').then((m) => ({ default: m.AdminReferrals })));
const AdminAffiliates = lazyPage(() => import('../pages/Admin/AdminAffiliates').then((m) => ({ default: m.AdminAffiliates })));
const AdminContacts = lazyPage(() => import('../pages/Admin/AdminContacts').then((m) => ({ default: m.AdminContacts })));
const AdminReviews = lazyPage(() => import('../pages/Admin/AdminReviews').then((m) => ({ default: m.AdminReviews })));
const AdminAdmins = lazyPage(() => import('../pages/Admin/AdminAdmins').then((m) => ({ default: m.AdminAdmins })));
const AdminPhotoUpload = lazyPage(() => import('../pages/Admin/AdminPhotoUpload').then((m) => ({ default: m.AdminPhotoUpload })));
const AdminWithdrawals = lazyPage(() => import('../pages/Admin/AdminWithdrawals').then((m) => ({ default: m.AdminWithdrawals })));
const AdminPackages = lazyPage(() => import('../pages/Admin/AdminPackages').then((m) => ({ default: m.AdminPackages })));

/** Same spinner as the boot loader in index.html. */
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="w-[34px] h-[34px] rounded-full border-2 border-gray-200 border-t-black animate-spin" />
  </div>
);

export const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route path={ROUTES.HOME} element={<Landing />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.GALLERY_LOGIN} element={<GalleryLogin />} />
      <Route path={ROUTES.START} element={<GiftChoice />} />
      <Route path={ROUTES.DISPOSABLE_CAMERA} element={<DisposableCamera />} />
      {/* /flash = stationery ad landing (ad target); /flash/register = stationery signup.
          The old combined Flash page stays reachable at /flash/legacy as a fallback. */}
      <Route path={ROUTES.FLASH} element={<FlashLanding />} />
      <Route path={ROUTES.FLASH_REGISTER} element={<FlashRegister />} />
      <Route path={ROUTES.FLASH_EVENT} element={<FlashRegister />} />
      <Route path="/flash/legacy" element={<Flash />} />
      <Route path={ROUTES.HERE_I_AM} element={<HereIAm />} />
      <Route path={ROUTES.FLASH_PLUS} element={<FlashPlus />} />
      <Route path={ROUTES.FLASH_THANKS} element={<FlashThanks />} />
      <Route path={ROUTES.GIFT_CALLBACK} element={<GiftCallback />} />
      <Route path={ROUTES.GIFT_CLAIM} element={<GiftClaim />} />
      <Route path={ROUTES.GIFT} element={<Gift />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route path={ROUTES.UPLOAD} element={<Upload />} />
      <Route path={ROUTES.GALLERY_SHOWCASE} element={<GalleryShowcase />} />
      <Route path={ROUTES.PUBLIC_GALLERY} element={<Gallery />} />
      <Route path={ROUTES.GALLERY} element={<Gallery />} />
      <Route path={ROUTES.GUEST_LANDING} element={<GuestLanding />} />
      <Route path={ROUTES.GUEST_SELFIE} element={<GuestSelfie />} />
      <Route path={ROUTES.GUEST_UPLOAD} element={<GuestUpload />} />
      <Route path={ROUTES.GUEST_GALLERY} element={<GuestGallery />} />
      <Route path={ROUTES.AFFILIATE} element={<Affiliate />} />
      <Route path={ROUTES.AFFILIATE_LOGIN} element={<AffiliateLogin />} />
      <Route path={ROUTES.AFFILIATE_DASHBOARD} element={<AffiliateDashboard />} />
      <Route path={ROUTES.HELP} element={<Help />} />
      <Route path={ROUTES.TERMS} element={<Terms />} />
      <Route path={ROUTES.REVIEW} element={<Review />} />
      <Route path={ROUTES.COUPON} element={<Coupon />} />
      <Route path={ROUTES.PAYMENT_CALLBACK} element={<PaymentCallback />} />
      <Route path={ROUTES.ADMIN} element={<AdminLogin />} />
      <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
      <Route path={ROUTES.ADMIN_USERS} element={<AdminUsers />} />
      <Route path={ROUTES.ADMIN_EVENTS} element={<AdminEvents />} />
      <Route path={ROUTES.ADMIN_COUPONS} element={<AdminCoupons />} />
      <Route path={ROUTES.ADMIN_CAMPAIGNS} element={<AdminCampaigns />} />
      <Route path={ROUTES.ADMIN_ADMINS} element={<AdminAdmins />} />
      <Route path={ROUTES.ADMIN_REFERRALS} element={<AdminReferrals />} />
      <Route path={ROUTES.ADMIN_AFFILIATES} element={<AdminAffiliates />} />
      <Route path={ROUTES.ADMIN_CONTACTS} element={<AdminContacts />} />
      <Route path={ROUTES.ADMIN_REVIEWS} element={<AdminReviews />} />
      <Route path={ROUTES.ADMIN_WITHDRAWALS} element={<AdminWithdrawals />} />
      <Route path={ROUTES.ADMIN_PACKAGES} element={<AdminPackages />} />
      <Route path={ROUTES.ADMIN_UPLOAD} element={<AdminPhotoUpload />} />
    </Routes>
    </Suspense>
  );
};
