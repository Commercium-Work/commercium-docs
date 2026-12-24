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
            { label: 'โปรไฟล์ เปลี่ยนรหัสผ่าน และ 2FA', slug: 'getting-started/profile-password' },
            { label: 'ภาษาไทย ฟอนต์ พ.ศ. และ PDF ภาษาไทย', slug: 'getting-started/thai-language-fonts' },
            { label: 'เปลี่ยนชื่อโดเมน (Domain)', slug: 'getting-started/change-domain' },
          ],
        },
        {
          label: 'สินค้า แค็ตตาล็อก และสต็อก',
          collapsed: true,
          items: [
            { label: 'เพิ่มสินค้าทั่วไป (Simple)', slug: 'products/add-product' },
            { label: 'หมวดหมู่ คุณลักษณะ และตัวกรอง', slug: 'products/categories-attributes' },
            { label: 'ประเภทสินค้าทั้งหมด', slug: 'products/product-types' },
            { label: 'รูปภาพ วิดีโอ สินค้าแนะนำ และ SEO', slug: 'products/images-seo-upsell' },
            { label: 'คลังสินค้า สต็อก และการแสดงผล', slug: 'products/inventory-display' },
            { label: 'นำเข้า CSV และจากมาร์เก็ตเพลส', slug: 'products/import-csv-marketplace' },
          ],
        },
        {
          label: 'ออเดอร์ จัดส่ง และการคืนสินค้า',
          collapsed: true,
          items: [
            { label: 'จัดการออเดอร์ ตรวจสลิป และอินวอยซ์', slug: 'orders-and-returns/manage-orders-invoices' },
            { label: 'จัดส่ง เลขพัสดุ และเอกสารใบปะหน้า', slug: 'orders-and-returns/shipments-and-labels' },
            { label: 'ยกเลิก คืนเงิน และประวัติธุรกรรม', slug: 'orders-and-returns/refunds-and-transactions' },
            { label: 'คำขอคืนและเปลี่ยนสินค้า (RMA)', slug: 'orders-and-returns/rma-returns' },
          ],
        },
        {
          label: 'รับเงิน ค่าส่ง และภาษี',
          collapsed: true,
          items: [
            { label: 'ตั้งค่า PromptPay รับชำระเงิน', slug: 'payment-shipping-tax/promptpay-setup' },
            { label: 'โอนธนาคาร COD และบัตรเครดิต', slug: 'payment-shipping-tax/bank-cod-gateway' },
            { label: 'ส่งฟรีและค่าส่งราคาเดียว', slug: 'payment-shipping-tax/shipping-rates' },
            { label: 'ไปรษณีย์ไทย และ Kerry / Flash', slug: 'payment-shipping-tax/thailand-post-and-couriers' },
            { label: 'ตั้งค่าภาษีมูลค่าเพิ่ม (VAT 7%)', slug: 'payment-shipping-tax/vat-tax' },
          ],
        },
        {
          label: 'ลูกค้า การตลาด และ SEO',
          collapsed: true,
          items: [
            { label: 'คูปองและซื้อ 1 แถม 1 (Cart Rules)', slug: 'customers-marketing-seo/coupons-and-bogo' },
            { label: 'ลดราคาทั้งหมวด (Catalog Rules)', slug: 'customers-marketing-seo/catalog-discounts' },
            { label: 'ข้อมูลลูกค้า รีวิว และ PDPA', slug: 'customers-marketing-seo/customers-reviews-pdpa' },
            { label: 'อีเมลการตลาดและแคมเปญ', slug: 'customers-marketing-seo/email-marketing' },
            { label: 'การค้นหา Redirect และ Sitemap', slug: 'customers-marketing-seo/search-seo-sitemap' },
            { label: 'ติดตั้ง Facebook Pixel', slug: 'customers-marketing-seo/facebook-pixel' },
          ],
        },
        {
          label: 'ตกแต่งหน้าร้าน ธีม และ CMS',
          collapsed: true,
          items: [
            { label: 'เปลี่ยนธีม แบนเนอร์ และหน้าแรก', slug: 'storefront-design/themes-and-banners' },
            { label: 'หน้า CMS แถบประกาศ และท้ายเว็บ', slug: 'storefront-design/cms-and-footer' },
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
          ],
        },
        {
          label: 'ระบบเสริม POS และ B2B',
          collapsed: true,
          items: [
            { label: 'ขายหน้าร้าน (POS) สาขา บาร์โค้ด', slug: 'addons-pos-b2b/pos-setup-and-reports' },
            { label: 'ขายส่ง (B2B) เครดิต และ RFQ', slug: 'addons-pos-b2b/b2b-companies-quotes' },
          ],
        },
        {
          label: 'คู่มือหน้าร้านสำหรับลูกค้า',
          collapsed: true,
          items: [
            { label: 'สำหรับลูกค้าทั่วไป (B2C)', slug: 'buyer-guide/b2c-shopping-guide' },
            { label: 'สำหรับลูกค้าองค์กร (B2B)', slug: 'buyer-guide/b2b-buyer-guide' },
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
