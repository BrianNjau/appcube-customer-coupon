const APPCUBE_API = {
  // Common
  ACCESS_TOKEN: `/baas/auth/v1.0/oauth2/token`,
  CSRF_TOKEN: `/u-route/baas/sys/v1.0/csrf/get`,
  CURRENT_USER: `/u-route/baas/sys/v1.0/currentuser`,
  WIDGET: `/magno/gallery/asset/widget`,
  SCRIPT_METADATA: `/u-route/baas/metadata/v1.0/Script/`,
  SCRIPT_DATA: `/u-route/baas/data/v1.0/query/Script`,
  GET_MERCHANTS: `/service/HKIC__merchantCouponCustomer/1.0.0/dm-reverse-proxy`,
}

export default APPCUBE_API
