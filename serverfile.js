// بارگذاری متغیرهای محیطی از فایل .env
require('dotenv').config();

// وارد کردن کتابخانه‌های مورد نیاز
const express = require('express');
const cors = require('cors');

// ایجاد برنامه اکسپرس
const app = express();

// فعال‌سازی میدل‌ورها برای پردازش JSON و اجازه دسترسی از دامنه‌های دیگر
app.use(express.json());
app.use(cors());

// ذخیره‌سازی منو و سفارش‌ها در حافظه (بدون دیتابیس)
const menu = [
  { code: 'D001', name: 'کباب کوبیده', orderCount: 0 },
  { code: 'D002', name: 'جوجه کباب', orderCount: 0 },
  { code: 'D003', name: 'قورمه سبزی', orderCount: 0 },
  { code: 'D004', name: 'زرشک پلو با مرغ', orderCount: 0 },
  { code: 'D005', name: 'جوجه ترش', orderCount: 0 },
  { code: 'D006', name: 'فسنجون', orderCount: 0 },
  { code: 'D007', name: 'ته چین گوشت', orderCount: 0 },
  { code: 'D008', name: 'ته چین مرغ', orderCount: 0 },
];

const orders = [];

// دریافت لیست غذاها و تعداد سفارش هر کدام
app.get('/api/menu', (req, res) => {
  res.json(menu);
});

// ثبت سفارش یک عضو تیم برای یک غذا
app.post('/api/order', (req, res) => {
  const { memberCode, dishCode } = req.body;

  if (orders.some((order) => order.memberCode === memberCode)) {
    return res.status(400).json({
      error: 'این کاربر قبلاً سفارش ثبت کرده است',
      code: 'DUPLICATE_ORDER',
    });
  }

  const dish = menu.find((item) => item.code === dishCode);
  if (!dish) {
    return res.status(400).json({
      error: 'کد غذا در منو وجود ندارد',
      code: 'DISH_NOT_FOUND',
    });
  }

  orders.push({ memberCode, dishCode });
  dish.orderCount += 1;

  res.status(201).json({ success: true });
});

// راه‌اندازی سرور روی پورت تعریف‌شده در متغیرهای محیطی
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
