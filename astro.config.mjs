import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.commercium.work',
  integrations: [
    starlight({
      title: 'Commercium',
      description: 'Commercium — premium online store websites · เว็บไซต์ร้านค้าออนไลน์ระดับพรีเมียม',
      logo: {
        src: './src/assets/logo.svg',
        alt: 'Commercium',
      },
      credits: false,
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'ภาษาไทย',
          lang: 'th',
        },
      },
      components: {
        Header: './src/components/Header.astro',
        Sidebar: './src/components/Sidebar.astro',
        TableOfContents: './src/components/TableOfContents.astro',
        Footer: './src/components/Footer.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#0f1115' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap',
          },
        },
        {
          tag: 'script',
          content: `if (!localStorage.getItem('starlight-theme')) { localStorage.setItem('starlight-theme', 'light'); document.documentElement.dataset.theme = 'light'; }`,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://commercium.work/assets/og/default-1200x630.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:secure_url', content: 'https://commercium.work/assets/og/default-1200x630.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:type', content: 'image/png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://commercium.work/assets/og/default-1200x630.png' },
        },
        {
          tag: 'script',
          content: `(function(){if(location.hostname!=='docs.commercium.work')return;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;function st(c){var a=c&&c.analytics?'granted':'denied',ad=c&&c.advertising?'granted':'denied';return{analytics_storage:a,ad_storage:ad,ad_user_data:ad,ad_personalization:ad};}var saved=null;try{saved=JSON.parse(localStorage.getItem('commercium-consent')||'null');}catch(e){}var first=st(saved);first.wait_for_update=500;gtag('consent','default',first);addEventListener('commercium:consent',function(e){gtag('consent','update',st(e.detail));});dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtm.js?id=GTM-NHCC6QLD';document.head.appendChild(g);})();`,
        },
        {
          tag: 'script',
          content: `(function(){if(location.hostname!=='docs.commercium.work')return;(function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=true;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);})(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');var saved=null;try{saved=JSON.parse(localStorage.getItem('commercium-consent')||'null');}catch(e){}window.fbq('consent',saved&&saved.advertising?'grant':'revoke');window.fbq('init','1136871148974025');window.fbq('track','PageView');addEventListener('commercium:consent',function(e){window.fbq('consent',e.detail&&e.detail.advertising?'grant':'revoke');});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var u;try{u=new URL(a.href,location.href);}catch(err){return;}if(/(^|\\.)line\\.me$/.test(u.hostname)){window.fbq('track','Contact',{content_name:'LINE OA',content_category:location.pathname});}else if(/^(m\\.me|(www\\.)?messenger\\.com)$/.test(u.hostname)){window.fbq('track','Contact',{content_name:'Messenger',content_category:location.pathname});}},true);})();`,
        },
      ],
      social: {
        youtube: 'https://www.youtube.com/@commercium-th',
      },
      sidebar: [
        {
          label: 'เริ่มต้นใช้งานและตั้งค่าร้าน',
          collapsed: true,
          items: [
            { label: 'ตั้งค่าชื่อร้าน โลโก้ และข้อมูลติดต่อ', slug: 'getting-started/store-settings' },
            { label: 'เข้าสู่ระบบหลังบ้านและภาพรวมเมนู', slug: 'getting-started/admin-overview-login' },
            { label: 'อ่านแดชบอร์ดและสถิติร้านค้า', slug: 'getting-started/dashboard-overview' },
            { label: 'โปรไฟล์ เปลี่ยนรหัสผ่าน และ 2FA', slug: 'getting-started/profile-password' },
            { label: 'ภาษาไทย ฟอนต์ พ.ศ. และ PDF ภาษาไทย', slug: 'getting-started/thai-language-fonts' },
            { label: 'เปลี่ยนชื่อโดเมน (Domain)', slug: 'getting-started/change-domain' },
          ],
        },
        {
          label: 'สินค้า แค็ตตาล็อก และสต็อก',
          collapsed: true,
          items: [
            { label: 'หมวดหมู่ คุณลักษณะ และตัวกรอง', slug: 'products/categories-attributes' },
            { label: 'เพิ่มสินค้าทั่วไป (Simple)', slug: 'products/add-product' },
            { label: 'สินค้าหลายสีหลายไซซ์ (Configurable)', slug: 'products/configurable-product' },
            { label: 'สินค้าแบบชุด (Bundle)', slug: 'products/bundle-product' },
            { label: 'สินค้าแบบกลุ่ม (Grouped)', slug: 'products/grouped-product' },
            { label: 'สินค้าแบบเสมือน / บริการ (Virtual)', slug: 'products/virtual-product' },
            { label: 'สินค้าไฟล์ดาวน์โหลด (Downloadable)', slug: 'products/downloadable-product' },
            { label: 'สินค้าจองคิว / นัดหมาย (Booking)', slug: 'products/booking-product' },
            { label: 'รูปภาพและวิดีโอสินค้า', slug: 'products/media-images-videos' },
            { label: 'สินค้าแนะนำ อัปเซล และครอสเซล', slug: 'products/related-upsell-crosssell' },
            { label: 'ราคากลุ่มลูกค้าและขั้นบันได', slug: 'products/customer-group-pricing' },
            { label: 'ตั้งค่า SEO หน้าสินค้า', slug: 'products/product-seo' },
            { label: 'คลังสินค้าและสต็อกหลายคลัง', slug: 'products/inventory-display' },
            { label: 'การแสดงผลสินค้าหน้าร้าน', slug: 'products/product-display-settings' },
            { label: 'นำเข้าจาก Shopee / Lazada / TikTok', slug: 'products/marketplace-import' },
            { label: 'นำเข้าและส่งออก CSV จำนวนมาก', slug: 'products/import-csv-marketplace' },
          ],
        },
        {
          label: 'ออเดอร์ จัดส่ง และการคืนสินค้า',
          collapsed: true,
          items: [
            { label: 'จัดการออเดอร์ ตรวจสลิป และอินวอยซ์', slug: 'orders-and-returns/manage-orders-invoices' },
            { label: 'ใบแจ้งหนี้ PDF และตั้งค่าเลขที่บิล', slug: 'orders-and-returns/invoices-pdf' },
            { label: 'จัดส่ง เลขพัสดุ และเอกสารใบปะหน้า', slug: 'orders-and-returns/shipments-and-labels' },
            { label: 'ยกเลิก คืนเงิน และประวัติธุรกรรม', slug: 'orders-and-returns/refunds-and-transactions' },
            { label: 'ตารางการจองและนัดหมาย (Bookings)', slug: 'orders-and-returns/sales-bookings' },
            { label: 'คำขอคืนและเปลี่ยนสินค้า (RMA)', slug: 'orders-and-returns/rma-returns' },
            { label: 'ตั้งค่ากฎ เหตุผล และสถานะ RMA', slug: 'orders-and-returns/rma-rules-reasons' },
          ],
        },
        {
          label: 'รับเงิน ค่าส่ง และภาษี',
          collapsed: true,
          items: [
            { label: 'ตั้งค่า PromptPay รับชำระเงิน', slug: 'payment-shipping-tax/promptpay-setup' },
            { label: 'โอนธนาคาร COD และบัตรเครดิต', slug: 'payment-shipping-tax/bank-cod-gateway' },
            { label: 'ชำระเงินออนไลน์ (Stripe / PayPal)', slug: 'payment-shipping-tax/online-payment-gateways' },
            { label: 'ส่งฟรีและค่าส่งราคาเดียว', slug: 'payment-shipping-tax/shipping-rates' },
            { label: 'ขนส่งเอกชน (Kerry / Flash / J&T)', slug: 'payment-shipping-tax/kerry-flash-workflow' },
            { label: 'ไปรษณีย์ไทย และ Kerry / Flash', slug: 'payment-shipping-tax/thailand-post-and-couriers' },
            { label: 'ตั้งค่าภาษีมูลค่าเพิ่ม (VAT 7%)', slug: 'payment-shipping-tax/vat-tax' },
          ],
        },
        {
          label: 'ลูกค้า การตลาด และ SEO',
          collapsed: true,
          items: [
            { label: 'คูปองและซื้อ 1 แถม 1 (Cart Rules)', slug: 'customers-marketing-seo/coupons-and-bogo' },
            { label: 'โปรโมชันซื้อ 1 แถม 1 (BOGO)', slug: 'customers-marketing-seo/buy-1-get-1' },
            { label: 'ลดราคาทั้งหมวด (Catalog Rules)', slug: 'customers-marketing-seo/catalog-discounts' },
            { label: 'ข้อมูลลูกค้า รีวิว และ PDPA', slug: 'customers-marketing-seo/customers-reviews-pdpa' },
            { label: 'จัดการและอนุมัติรีวิวสินค้า', slug: 'customers-marketing-seo/product-reviews' },
            { label: 'นโยบายคุกกี้และคำขอ PDPA / GDPR', slug: 'customers-marketing-seo/pdpa-gdpr' },
            { label: 'อีเมลการตลาดและแคมเปญ', slug: 'customers-marketing-seo/email-marketing' },
            { label: 'คำค้นหาและคำพ้องความหมาย', slug: 'customers-marketing-seo/search-synonyms' },
            { label: 'URL Rewrites และ Sitemap', slug: 'customers-marketing-seo/search-seo-sitemap' },
            { label: 'ติดตั้ง Facebook Pixel', slug: 'customers-marketing-seo/facebook-pixel' },
          ],
        },
        {
          label: 'ตกแต่งหน้าร้าน ธีม และ CMS',
          collapsed: true,
          items: [
            { label: 'เปลี่ยนธีม แบนเนอร์ และตกแต่งหน้าแรก', slug: 'storefront-design/themes-and-banners' },
            { label: 'ส่วนประกอบหน้าแรกและสไลด์แบนเนอร์', slug: 'storefront-design/home-sections' },
            { label: 'หน้า CMS แถบประกาศ และท้ายเว็บ', slug: 'storefront-design/cms-and-footer' },
            { label: 'แถบประกาศ Footer และ CSS/JS เสริม', slug: 'storefront-design/announcement-footer-scripts' },
            { label: 'ใช้ Magic AI ช่วยเขียนสินค้า', slug: 'storefront-design/magic-ai' },
          ],
        },
        {
          label: 'รายงาน สิทธิ์ผู้ใช้ และระบบ',
          collapsed: true,
          items: [
            { label: 'แดชบอร์ด รายงาน และส่งออกไฟล์', slug: 'reports-permissions-system/reports-and-dashboard' },
            { label: 'เพิ่มพนักงาน กำหนดและถอดสิทธิ์', slug: 'reports-permissions-system/staff-and-permissions' },
            { label: 'หลายภาษาและหลายสกุลเงิน', slug: 'reports-permissions-system/languages-currencies' },
            { label: 'อีเมลแจ้งเตือน Captcha และ API', slug: 'reports-permissions-system/email-captcha-api' },
            { label: 'สถานะระบบ แคช และ API Tokens', slug: 'reports-permissions-system/cache-health-api' },
          ],
        },
        {
          label: 'ระบบเสริม POS และ B2B',
          collapsed: true,
          items: [
            { label: 'POS: สาขาและแคชเชียร์', slug: 'addons-pos-b2b/pos-setup-and-reports' },
            { label: 'POS: ใบเสร็จ บาร์โค้ด เบิกสต็อก', slug: 'addons-pos-b2b/pos-receipts-barcodes' },
            { label: 'POS: ประวัติขายและรายงานกะ', slug: 'addons-pos-b2b/pos-shifts-reports' },
            { label: 'B2B: บริษัทลูกค้าและองค์กร', slug: 'addons-pos-b2b/b2b-companies-quotes' },
            { label: 'B2B: แคตตาล็อกราคาและเครดิต', slug: 'addons-pos-b2b/b2b-catalogs-credit' },
            { label: 'B2B: ใบเสนอราคา (RFQ) และ PO', slug: 'addons-pos-b2b/b2b-quotes-po' },
          ],
        },
        {
          label: 'คู่มือหน้าร้านสำหรับลูกค้า',
          collapsed: true,
          items: [
            { label: 'ภาพรวมลูกค้าทั่วไป (B2C)', slug: 'buyer-guide/b2c-shopping-guide' },
            { label: 'B2C: สมัคร สั่งซื้อ และติดตามออเดอร์', slug: 'buyer-guide/b2c-checkout-tracking' },
            { label: 'B2C: บัญชีส่วนตัวและสมุดที่อยู่', slug: 'buyer-guide/b2c-account-addresses' },
            { label: 'B2C: รีวิว รายการโปรด และเปรียบเทียบ', slug: 'buyer-guide/b2c-reviews-wishlist' },
            { label: 'B2C: คืนสินค้า (RMA) และ PDPA', slug: 'buyer-guide/b2c-rma-pdpa' },
            { label: 'ภาพรวมลูกค้าองค์กร (B2B)', slug: 'buyer-guide/b2b-buyer-guide' },
            { label: 'B2B: วงเงินเครดิตและใบสั่งซื้อ (PO)', slug: 'buyer-guide/b2b-credit-po-tracking' },
            { label: 'B2B: พนักงานจัดซื้อและสิทธิ์อนุมัติ', slug: 'buyer-guide/b2b-team-approvals' },
            { label: 'B2B: สั่งซื้อด่วน (Quick Order)', slug: 'buyer-guide/b2b-quick-order' },
            { label: 'B2B: เจรจาใบเสนอราคา (RFQ)', slug: 'buyer-guide/b2b-rfq-negotiation' },
          ],
        },
        {
          label: 'แก้ไขปัญหาที่พบบ่อย (FAQ)',
          collapsed: true,
          items: [
            { label: 'ปัญหาที่พบบ่อยและวิธีแก้เบื้องต้น', slug: 'troubleshooting-faq/common-issues' },
          ],
        },
      ],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
