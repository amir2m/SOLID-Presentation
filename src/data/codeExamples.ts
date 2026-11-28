import type { CodeExample, Lang } from '../types'

import srpBeforeJs from '../content/code/srp/before.js?raw'
import srpAfterJs from '../content/code/srp/after.js?raw'
import srpBeforeCs from '../content/code/srp/before.cs?raw'
import srpAfterCs from '../content/code/srp/after.cs?raw'
import srpBeforePy from '../content/code/srp/before.py?raw'
import srpAfterPy from '../content/code/srp/after.py?raw'
import srpOut from '../content/code/srp/expected.json'

import ocpBeforeJs from '../content/code/ocp/before.js?raw'
import ocpAfterJs from '../content/code/ocp/after.js?raw'
import ocpBeforeCs from '../content/code/ocp/before.cs?raw'
import ocpAfterCs from '../content/code/ocp/after.cs?raw'
import ocpBeforePy from '../content/code/ocp/before.py?raw'
import ocpAfterPy from '../content/code/ocp/after.py?raw'
import ocpOut from '../content/code/ocp/expected.json'

import lspBeforeJs from '../content/code/lsp/before.js?raw'
import lspAfterJs from '../content/code/lsp/after.js?raw'
import lspBeforeCs from '../content/code/lsp/before.cs?raw'
import lspAfterCs from '../content/code/lsp/after.cs?raw'
import lspBeforePy from '../content/code/lsp/before.py?raw'
import lspAfterPy from '../content/code/lsp/after.py?raw'
import lspOut from '../content/code/lsp/expected.json'

import ispBeforeJs from '../content/code/isp/before.js?raw'
import ispAfterJs from '../content/code/isp/after.js?raw'
import ispBeforeCs from '../content/code/isp/before.cs?raw'
import ispAfterCs from '../content/code/isp/after.cs?raw'
import ispBeforePy from '../content/code/isp/before.py?raw'
import ispAfterPy from '../content/code/isp/after.py?raw'
import ispOut from '../content/code/isp/expected.json'

import dipBeforeJs from '../content/code/dip/before.js?raw'
import dipAfterJs from '../content/code/dip/after.js?raw'
import dipBeforeCs from '../content/code/dip/before.cs?raw'
import dipAfterCs from '../content/code/dip/after.cs?raw'
import dipBeforePy from '../content/code/dip/before.py?raw'
import dipAfterPy from '../content/code/dip/after.py?raw'
import dipOut from '../content/code/dip/expected.json'

import combinedJs from '../content/code/combined/after.js?raw'
import combinedCs from '../content/code/combined/after.cs?raw'
import combinedPy from '../content/code/combined/after.py?raw'
import combinedOut from '../content/code/combined/expected.json'

const langs = (js: string, cs: string, py: string): Record<Lang, string> => ({ js, cs, py })

export const codeExamples: Record<string, CodeExample> = {
  srp: {
    id: 'srp',
    fileName: { js: 'invoice.js', cs: 'Invoice.cs', py: 'invoice.py' },
    before: {
      summary:
        'کلاس `Invoice` سه کار متفاوت انجام میدهد: محاسبه، ذخیره و ارسال ایمیل. هر کدام از این کارها دلیل جداگانه ای برای تغییر دارد و همه آن تغییرها به همین یک کلاس میرسند.',
      notes: [
        { id: 1, tone: 'info', text: 'محاسبه جمع فاکتور کار خود `Invoice` است و این جا جایش درست است.' },
        {
          id: 2,
          tone: 'problem',
          text: 'ذخیره در پایگاه داده یک مسئولیت جداست. اگر نوع پایگاه داده یا شکل ذخیره عوض شود، باید `Invoice` را باز کنیم.',
        },
        {
          id: 3,
          tone: 'problem',
          text: 'ارسال ایمیل یک دلیل دیگر برای تغییر است. عوض کردن سرویس ایمیل نباید به کلاسی برسد که مبلغ را حساب میکند.',
        },
        {
          id: 4,
          tone: 'info',
          text: 'کد استفاده کننده همه چیز را از یک شیء میخواهد؛ پس هر تغییری در این سه کار، به همین یک کلاس میرسد.',
        },
      ],
      code: langs(srpBeforeJs, srpBeforeCs, srpBeforePy),
      output: srpOut.before,
    },
    after: {
      summary:
        'حالا هر کلاس یک کار دارد. `Invoice` فقط محاسبه میکند، `InvoiceRepository` فقط ذخیره میکند و `EmailService` فقط پیام میفرستد. خروجی برنامه همان قبلی است، اما هر تغییر فقط به یک کلاس میرسد.',
      notes: [
        {
          id: 1,
          tone: 'good',
          text: '`Invoice` فقط داده های فاکتور و محاسبه جمع آن را دارد. تنها دلیل تغییرش، تغییر قوانین خود فاکتور است.',
        },
        {
          id: 2,
          tone: 'good',
          text: '`InvoiceRepository` تنها جایی است که با ذخیره سازی سروکار دارد. عوض کردن پایگاه داده فقط همین کلاس را تغییر میدهد.',
        },
        {
          id: 3,
          tone: 'good',
          text: '`EmailService` فقط پیام میفرستد. اگر سرویس ایمیل عوض شود، محاسبه فاکتور دست نمیخورد.',
        },
        {
          id: 4,
          tone: 'info',
          text: 'کد استفاده کننده این سه شیء کوچک را کنار هم قرار میدهد. خروجی دقیقا مثل قبل است؛ فقط ساختار بهتر شده.',
        },
      ],
      code: langs(srpAfterJs, srpAfterCs, srpAfterPy),
      output: srpOut.after,
    },
  },

  ocp: {
    id: 'ocp',
    fileName: { js: 'discounts.js', cs: 'Discounts.cs', py: 'discounts.py' },
    before: {
      summary:
        'همه انواع تخفیف داخل یک متد و با شرط های پشت سر هم تعریف شده اند. برای اضافه کردن مشتری `premium` مجبور شدیم همان متد قدیمی را دوباره ویرایش کنیم.',
      notes: [
        {
          id: 1,
          tone: 'problem',
          text: 'همه انواع تخفیف در یک متد و با شرط های پشت سر هم نوشته شده اند. این متد باید همه انواع مشتری را بشناسد.',
        },
        {
          id: 2,
          tone: 'problem',
          text: 'برای اضافه کردن مشتری `premium` همین متد قدیمی و تست شده را دوباره ویرایش کردیم. با هر نوع جدید، این اتفاق تکرار میشود.',
        },
        { id: 3, tone: 'info', text: 'اگر نوع ناشناخته ای برسد، فقط در زمان اجرا متوجه میشویم.' },
      ],
      code: langs(ocpBeforeJs, ocpBeforeCs, ocpBeforePy),
      output: ocpOut.before,
    },
    after: {
      summary:
        'هر نوع تخفیف یک کلاس جداست که متد `calculate` دارد. `PriceCalculator` فقط میداند که یک «استراتژی تخفیف» میگیرد و آن را صدا میزند. برای `PremiumDiscount` فقط یک کلاس تازه نوشتیم و ماشین حساب اصلی دست نخورد.',
      notes: [
        {
          id: 1,
          tone: 'contract',
          text: 'هر تخفیف یک قرارداد ساده را رعایت میکند: متدی به نام `calculate` که قیمت را میگیرد و مقدار تخفیف را برمیگرداند. در C# این قرارداد interface `IDiscountStrategy` است و در جاوااسکریپت و پایتون داشتن همین متد کافی است.',
        },
        {
          id: 2,
          tone: 'good',
          text: '`PriceCalculator` هیچ شرطی ندارد. یک استراتژی تخفیف میگیرد و آن را صدا میزند، پس برای انواع جدید تغییر نمیکند.',
        },
        {
          id: 3,
          tone: 'good',
          text: '`PremiumDiscount` یک کلاس کاملا تازه است و برای اضافه کردنش هیچ خطی از کد قبلی ویرایش نشد. این همان «باز برای گسترش» است.',
        },
        { id: 4, tone: 'info', text: 'هنگام استفاده، تخفیف مناسب را به ماشین حساب میدهیم. خروجی همان چهار عدد قبلی است.' },
      ],
      code: langs(ocpAfterJs, ocpAfterCs, ocpAfterPy),
      output: ocpOut.after,
    },
  },

  lsp: {
    id: 'lsp',
    fileName: { js: 'birds.js', cs: 'Birds.cs', py: 'birds.py' },
    before: {
      summary:
        'کلاس `Bird` قول میدهد که همه پرنده ها `fly` دارند. `Penguin` مجبور است این قول را با پرتاب خطا بشکند و تابع `letBirdsFly` وسط کار از کار میافتد.',
      notes: [
        {
          id: 1,
          tone: 'problem',
          text: 'کلاس `Bird` قول میدهد که «هر پرنده ای پرواز میکند». ریشه مشکل همین فرض اشتباه است.',
        },
        {
          id: 2,
          tone: 'problem',
          text: '`Penguin` مجبور شده `fly` را بازنویسی کند و خطا پرتاب کند. فرزند، قول والد را شکسته است.',
        },
        {
          id: 3,
          tone: 'info',
          text: 'این تابع به قول `Bird` اعتماد کرده و برای همه `fly` را صدا میزند. دلیلی ندارد نگران پنگوئن باشد.',
        },
        {
          id: 4,
          tone: 'problem',
          text: 'گنجشک پرواز میکند، اما با رسیدن به پنگوئن برنامه از کار میافتد. پنگوئن جایگزین درستی برای `Bird` نبود.',
        },
      ],
      code: langs(lspBeforeJs, lspBeforeCs, lspBeforePy),
      output: lspOut.before,
    },
    after: {
      summary:
        '`Bird` فقط رفتارهای مشترک واقعی مثل `eat` را دارد. پرواز یک قرارداد جداست: در C# interface `IFlyable` و در جاوااسکریپت و پایتون هر شیئی که متد `fly` دارد. حالا هر پرنده ای که به جای `Bird` استفاده شود، قول های `Bird` را نگه میدارد.',
      notes: [
        { id: 1, tone: 'good', text: '`Bird` فقط رفتاری را دارد که واقعا برای همه پرنده ها درست است، مثل `eat`.' },
        { id: 2, tone: 'good', text: 'فقط `Sparrow` که واقعا پرواز میکند، متد `fly` را دارد.' },
        {
          id: 3,
          tone: 'contract',
          text: 'پرواز یک قابلیت جداست. در C# interface `IFlyable` آن را مشخص میکند و `OfType` فقط پرنده هایی را که پرواز میکنند جدا میکند؛ دادن پنگوئن به `LetBirdsFly` همان موقع خطای کامپایل میدهد. در جاوااسکریپت و پایتون با {{duck typing}} بررسی میکنیم که شیء متد `fly` دارد یا نه.',
        },
        {
          id: 4,
          tone: 'good',
          text: 'هر `Bird` را میشود هر جایی که `Bird` لازم است استفاده کرد و قولش را نگه میدارد. LSP دقیقا همین را میخواهد.',
        },
      ],
      code: langs(lspAfterJs, lspAfterCs, lspAfterPy),
      output: lspOut.after,
    },
  },

  isp: {
    id: 'isp',
    fileName: { js: 'printers.js', cs: 'Printers.cs', py: 'printers.py' },
    before: {
      summary:
        'قرارداد `IMachine` از همه دستگاه ها سه کار میخواهد. `BasicPrinter` فقط چاپ بلد است، اما مجبور شده اسکن و فکس را هم بنویسد و در آن ها خطا پرتاب کند. کد کامپایل میشود، اما در زمان اجرا میشکند.',
      notes: [
        {
          id: 1,
          tone: 'problem',
          text: 'یک قرارداد بزرگ که از همه دستگاه ها چاپ، اسکن و فکس را میخواهد. در C# این interface `IMachine` است؛ در جاوااسکریپت و پایتون که `interface` ندارند، یک کلاس پایه همین نقش را بازی میکند.',
        },
        {
          id: 2,
          tone: 'problem',
          text: '`BasicPrinter` فقط چاپ بلد است، اما مجبور شده `scan` و `fax` را هم بنویسد و در آن ها خطا پرتاب کند.',
        },
        {
          id: 3,
          tone: 'problem',
          text: 'از ظاهر کد معلوم نیست که این دستگاه اسکن نمیکند. خطا فقط وقتی پیدا میشود که برنامه اجرا شود.',
        },
      ],
      code: langs(ispBeforeJs, ispBeforeCs, ispBeforePy),
      output: ispOut.before,
    },
    after: {
      summary:
        'هر قابلیت یک قرارداد کوچک دارد. `BasicPrinter` فقط چاپ میکند و `MultiFunctionPrinter` هر سه کار را. تابع ها هم فقط قابلیتی را میخواهند که لازم دارند؛ در C# اگر چاپگر ساده را به `ScanWith` بدهیم، همان موقع کامپایلر خطا میگیرد، نه وسط اجرای برنامه.',
      notes: [
        {
          id: 1,
          tone: 'good',
          text: 'قابلیت ها جدا شده اند. در C# سه interface کوچک داریم و `BasicPrinter` فقط `IPrinter` را پیاده میکند. در جاوااسکریپت و پایتون چاپگر ساده فقط متد `print` دارد و نه بیشتر.',
        },
        { id: 2, tone: 'good', text: '`MultiFunctionPrinter` هر سه قابلیت را واقعا دارد، پس هر سه را پیاده میکند.' },
        {
          id: 3,
          tone: 'contract',
          text: 'هر تابع فقط قابلیتی را میخواهد که لازم دارد: تابع چاپ فقط چاپگر میخواهد و تابع اسکن فقط اسکنر.',
        },
        {
          id: 4,
          tone: 'info',
          text: 'هر دو دستگاه چاپ میکنند و فقط دستگاه چندکاره اسکن میکند. در C# دادن چاپگر ساده به `ScanWith` اصلا کامپایل نمیشود.',
        },
      ],
      code: langs(ispAfterJs, ispAfterCs, ispAfterPy),
      output: ispOut.after,
    },
  },

  dip: {
    id: 'dip',
    fileName: { js: 'orders.js', cs: 'Orders.cs', py: 'orders.py' },
    before: {
      summary:
        '`OrderService` در constructor خودش `EmailService` را میسازد. منطق سفارش و روش اطلاع رسانی به هم گره خورده اند؛ برای ارسال پیامک باید خود `OrderService` را تغییر دهیم.',
      notes: [
        {
          id: 1,
          tone: 'problem',
          text: '`OrderService` خودش با `new` یک `EmailService` مشخص میسازد. منطق سفارش به یک روش ارسال خاص چسبیده است.',
        },
        { id: 2, tone: 'info', text: '`EmailService` جزئیات سطح پایین است: این که پیام دقیقا چطور فرستاده میشود.' },
        {
          id: 3,
          tone: 'problem',
          text: 'برای ارسال پیامک، یا برای تست بدون ایمیل واقعی، باید خود `OrderService` را ویرایش کنیم.',
        },
      ],
      code: langs(dipBeforeJs, dipBeforeCs, dipBeforePy),
      output: dipOut.before,
    },
    after: {
      summary:
        '`OrderService` فقط یک «اطلاع رسان» از بیرون میگیرد که متد `send` دارد. در C# این قرارداد interface `INotificationService` است و در جاوااسکریپت و پایتون هر شیئی با متد `send`. حالا بدون تغییر حتی یک خط از `OrderService` میتوان ایمیل، پیامک یا هر روش دیگری را به آن داد.',
      notes: [
        {
          id: 1,
          tone: 'contract',
          text: 'قرارداد اطلاع رسانی یعنی «هر چیزی که متد `send` دارد». در C# interface `INotificationService` است و در جاوااسکریپت و پایتون هر شیئی با متد `send`. ایمیل و پیامک هر دو این قرارداد را رعایت میکنند.',
        },
        {
          id: 2,
          tone: 'good',
          text: '`OrderService` اطلاع رسان را از بیرون و از راه constructor میگیرد. به این کار {{constructor injection}} میگویند.',
        },
        {
          id: 3,
          tone: 'good',
          text: 'منطق سفارش فقط میداند که باید `send` را صدا بزند. لازم نیست بداند پیام با ایمیل میرود یا پیامک.',
        },
        {
          id: 4,
          tone: 'info',
          text: 'انتخاب روش ارسال به بیرون از `OrderService` منتقل شد. بدون تغییر حتی یک خط از آن، یک بار ایمیل و یک بار پیامک فرستادیم.',
        },
      ],
      code: langs(dipAfterJs, dipAfterCs, dipAfterPy),
      output: dipOut.after,
    },
  },

  combined: {
    id: 'combined',
    fileName: { js: 'checkout.js', cs: 'Checkout.cs', py: 'checkout.py' },
    after: {
      summary:
        'یک فرایند خرید کوچک که هر پنج اصل در آن دیده میشود. روی هر یادداشت بزنید تا خط های مربوط به آن اصل در کد روشن شوند.',
      notes: [
        { id: 1, tone: 'good', text: '{{S}}: `Order` فقط مبلغ ها و جمع آن ها را میشناسد. پرداخت و اطلاع رسانی کار او نیست.' },
        {
          id: 2,
          tone: 'good',
          text: '{{O}}: برای روش پرداخت جدید فقط یک کلاس تازه مینویسیم. `CheckoutService` تغییر نمیکند.',
        },
        {
          id: 3,
          tone: 'good',
          text: '{{L}}: همه روش های پرداخت یک قول را نگه میدارند: مبلغ را میگیرند و رسید برمیگردانند. هیچ کدام خطای «پشتیبانی نمیشود» پرتاب نمیکنند.',
        },
        {
          id: 4,
          tone: 'contract',
          text: '{{I}}: قراردادها کوچک اند. پرداخت فقط `pay` دارد و اطلاع رسان فقط `send`. در جاوااسکریپت و پایتون همین شکل ساده اشیا قرارداد ماست.',
        },
        {
          id: 5,
          tone: 'good',
          text: '{{D}}: `CheckoutService` وابستگی هایش را از constructor میگیرد و فقط قرارداد را میشناسد؛ نمیداند پرداخت با کارت است یا پیام با پیامک میرود.',
        },
      ],
      code: langs(combinedJs, combinedCs, combinedPy),
      output: combinedOut.after,
    },
  },
}
