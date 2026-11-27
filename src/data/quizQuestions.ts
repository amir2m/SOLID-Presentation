import type { Lang, PrincipleId } from '../types'

export type LetterChoice = 'S' | 'O' | 'L' | 'I' | 'D'

interface BaseQuestion {
  id: string
  principle: PrincipleId | 'general'
  kindLabel: string
  prompt: string
  code?: { lang: Lang; source: string }
  explanation: string
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'choice'
  options: string[]
  answer: number
}

export interface MatchQuestion extends BaseQuestion {
  type: 'match'
  items: { text: string; answer: LetterChoice }[]
}

export type QuizQuestion = ChoiceQuestion | MatchQuestion

export const letterToPrinciple: Record<LetterChoice, PrincipleId> = {
  S: 'srp',
  O: 'ocp',
  L: 'lsp',
  I: 'isp',
  D: 'dip',
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'choice',
    principle: 'srp',
    kindLabel: 'تشخیص اصل نقض شده',
    prompt:
      'کلاس `ReportManager` داده ها را از پایگاه داده میخواند، از آن ها فایل PDF میسازد و فایل را ایمیل میکند. کدام اصل بیش از همه نقض شده است؟',
    options: ['تک مسئولیتی (S)', 'باز/بسته (O)', 'جایگزینی لیسکوف (L)', 'وارونگی وابستگی (D)'],
    answer: 0,
    explanation:
      'این کلاس سه دلیل جدا برای تغییر دارد: شکل پایگاه داده، قالب PDF و سرویس ایمیل. هر کدام از این ها میتواند بدون ربط به بقیه عوض شود، پس جایشان در سه کلاس جداست.',
  },
  {
    id: 'q2',
    type: 'choice',
    principle: 'ocp',
    kindLabel: 'تفسیر کد',
    prompt: 'هر چند هفته یک روش ارسال جدید به این تابع اضافه میشود. بهترین پیشنهاد کدام است؟',
    code: {
      lang: 'js',
      source: `function shippingCost(method, weight) {
  if (method === "post") return weight * 2;
  if (method === "courier") return weight * 5;
  if (method === "drone") return weight * 9; // added this week
}`,
    },
    options: [
      'تبدیل `if`ها به `switch` تا کد مرتب تر شود',
      'ساختن یک کلاس برای هر روش ارسال با متد `cost` و دادن آن به تابع',
      'نوشتن کامنت بیشتر بالای هر شرط',
      'کپی کردن تابع برای هر روش ارسال جدید',
    ],
    answer: 1,
    explanation:
      '`switch` فقط شکل شرط ها را عوض میکند و هنوز برای هر روش تازه باید همان تابع را ویرایش کنیم. اگر هر روش یک کلاس با قرارداد مشترک باشد، روش جدید یعنی یک کلاس جدید و تابع اصلی دست نمیخورد. این همان اصل باز/بسته است.',
  },
  {
    id: 'q3',
    type: 'choice',
    principle: 'lsp',
    kindLabel: 'تفسیر کد',
    prompt:
      'تابعی لیستی از `Account` میگیرد و از همه آن ها برداشت میکند. با رسیدن به `FixedDeposit` برنامه خطا میدهد. مشکل اصلی چیست؟',
    code: {
      lang: 'js',
      source: `class Account {
  withdraw(amount) { this.balance -= amount; }
}

class FixedDeposit extends Account {
  withdraw(amount) { throw new Error("Not allowed"); }
}`,
    },
    options: [
      'تابع باید دور هر برداشت `try/catch` بگذارد',
      'فرزند قول والد را نگه نداشته و جایگزین امنی برای `Account` نیست',
      'جاوااسکریپت ارث بری را درست پشتیبانی نمیکند',
      'کلاس `Account` بیش از حد کوچک است',
    ],
    answer: 1,
    explanation:
      'کدی که با `Account` کار میکند انتظار دارد `withdraw` کار کند. `FixedDeposit` این انتظار را میشکند، پس اصل جایگزینی لیسکوف نقض شده است. `try/catch` فقط مشکل را پنهان میکند؛ راه بهتر این است که برداشت یک قابلیت جدا باشد و فقط حساب هایی که واقعا برداشت دارند آن را داشته باشند.',
  },
  {
    id: 'q4',
    type: 'choice',
    principle: 'isp',
    kindLabel: 'چندگزینه ای',
    prompt:
      'interface `IWorker` دو متد `Work()` و `Eat()` دارد. کلاس `RobotWorker` مجبور است `Eat()` را با پرتاب خطا پیاده کند. بهترین راه کدام است؟',
    options: [
      'متد `Eat()` در ربات را خالی بگذاریم تا خطا ندهد',
      'یک متد سوم به interface اضافه کنیم که بگوید کارگر غذا میخورد یا نه',
      'interface را به دو interface کوچک تر مثل `IWorkable` و `IEatable` تقسیم کنیم',
      'ربات را از برنامه حذف کنیم',
    ],
    answer: 2,
    explanation:
      'ربات به متدی وابسته شده که لازم ندارد. متد خالی هم یک قول دروغ است. با تقسیم interface، ربات فقط `IWorkable` را پیاده میکند و انسان ها هر دو را. این همان اصل تفکیک رابط هاست.',
  },
  {
    id: 'q5',
    type: 'choice',
    principle: 'dip',
    kindLabel: 'تفسیر کد',
    prompt: 'چرا تست کردن این کلاس بدون ساختن فایل PDF واقعی سخت است و راه بهتر چیست؟',
    code: {
      lang: 'cs',
      source: `public class ReportService
{
    private readonly PdfExporter _exporter = new PdfExporter();

    public void Publish(Report report)
    {
        _exporter.Export(report);
    }
}`,
    },
    options: [
      'چون `PdfExporter` کلاس کندی است؛ باید سریع ترش کنیم',
      'چون `ReportService` خودش `PdfExporter` را میسازد؛ بهتر است یک `IExporter` از راه constructor بگیرد',
      'چون متد `Publish` باید `static` باشد',
      'چون کلاس باید `sealed` باشد',
    ],
    answer: 1,
    explanation:
      'منطق اصلی به یک پیاده سازی مشخص چسبیده است. اگر `ReportService` یک `IExporter` از constructor بگیرد، در تست میشود یک خروجی گیر ساختگی داد و در برنامه واقعی PDF یا Excel را. این وارونگی وابستگی با کمک تزریق وابستگی است.',
  },
  {
    id: 'q6',
    type: 'choice',
    principle: 'srp',
    kindLabel: 'چندگزینه ای',
    prompt: 'کدام جمله درباره اصل تک مسئولیتی درست است؟',
    options: [
      'هر کلاس باید دقیقا یک متد داشته باشد',
      'هر کلاس باید یک دلیل اصلی برای تغییر داشته باشد',
      'هیچ کلاسی نباید به کلاس دیگری وابسته باشد',
      'هر فایل باید کمتر از پنجاه خط باشد',
    ],
    answer: 1,
    explanation:
      'SRP درباره انسجام است. کلاس `Invoice` میتواند چند متد داشته باشد، اگر همه به خود فاکتور مربوط باشند. معیار، تعداد متد یا خط نیست؛ «دلیل تغییر» است.',
  },
  {
    id: 'q7',
    type: 'match',
    principle: 'general',
    kindLabel: 'وصل کردن مسئله به اصل',
    prompt: 'هر مسئله را به اصلی که بیش از همه نقض کرده وصل کنید.',
    items: [
      { text: 'برای هر روش پرداخت جدید، تابع پرداخت قدیمی را ویرایش میکنیم.', answer: 'O' },
      { text: 'کلاس فرزند متد والد را با پرتاب خطا بازنویسی کرده است.', answer: 'L' },
      { text: 'سرویس سفارش درون خودش `new SmsSender()` مینویسد.', answer: 'D' },
      { text: 'چاپگر ساده مجبور است متد `Fax()` را پیاده کند.', answer: 'I' },
      { text: 'یک کلاس هم قیمت را حساب میکند و هم فاکتور را ذخیره میکند.', answer: 'S' },
    ],
    explanation:
      'تابع پرداختی که مدام ویرایش میشود: باز/بسته. فرزندی که قول والد را میشکند: لیسکوف. ساختن مستقیم سرویس با `new`: وارونگی وابستگی. متد اجباری بی مصرف: تفکیک رابط ها. دو کار نامرتبط در یک کلاس: تک مسئولیتی.',
  },
  {
    id: 'q8',
    type: 'choice',
    principle: 'dip',
    kindLabel: 'چندگزینه ای',
    prompt: 'فرق وارونگی وابستگی (DIP) و تزریق وابستگی (DI) چیست؟',
    options: [
      'هیچ فرقی ندارند؛ دو اسم برای یک چیزند',
      'DIP یک اصل طراحی است و DI یکی از تکنیک های رسیدن به آن، مثلا دادن وابستگی از راه constructor',
      'DI فقط با framework های بزرگ ممکن است',
      'DIP فقط در جاوااسکریپت معنا دارد',
    ],
    answer: 1,
    explanation:
      'DIP میگوید «به abstraction وابسته باش و جزئیات را نشناس». DI یک روش عملی است که وابستگی را از بیرون به کلاس میدهد. برای DI هیچ frameworkی لازم نیست؛ یک پارامتر در constructor کافی است.',
  },
  {
    id: 'q9',
    type: 'choice',
    principle: 'isp',
    kindLabel: 'چندگزینه ای',
    prompt: 'جاوااسکریپت کلمه کلیدی `interface` ندارد. در این زبان چطور ایده «قرارداد» را پیاده میکنیم؟',
    options: [
      'نمیشود؛ SOLID در جاوااسکریپت کاربرد ندارد',
      'با شکل شیء: هر شیئی که متدهای لازم را دارد قرارداد را رعایت کرده است (duck typing)',
      'باید حتما از TypeScript استفاده کنیم',
      'با نوشتن کلمه `interface` در کامنت',
    ],
    answer: 1,
    explanation:
      'در جاوااسکریپت قرارداد ساختاری است: اگر شیئی متد `send` دارد، میتواند اطلاع رسان باشد. به این روش duck typing میگویند. TypeScript ابزار خوبی برای نوشتن قراردادهاست، اما برای رعایت اصول لازم نیست.',
  },
  {
    id: 'q10',
    type: 'choice',
    principle: 'general',
    kindLabel: 'چندگزینه ای',
    prompt:
      'یک اسکریپت سی خطی نوشته اید که فقط یک بار برای تبدیل یک فایل اجرا میشود. آیا باید برایش چند interface و کلاس جدا بسازید؟',
    options: [
      'بله، SOLID باید همیشه و در هر کدی کامل رعایت شود',
      'نه لزوما؛ SOLID ابزاری برای مدیریت تغییر است و این جا تغییری در راه نیست',
      'بله، چون کلاس بیشتر یعنی طراحی بهتر',
      'نه، چون SOLID فقط برای C# است',
    ],
    answer: 1,
    explanation:
      'SOLID اصول راهنماست و قرار نیست مکانیکی اجرا شود. هدف، کدی است که بشود با خیال راحت تغییرش داد. وقتی تغییری در راه نیست، کد ساده و مستقیم بهترین انتخاب است.',
  },
]
