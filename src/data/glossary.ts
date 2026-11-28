/**
 * Short Persian explanations for English terms. Any {{term}} in the content
 * that matches a key here gets a tooltip.
 */
export const glossary: Record<string, { fa: string; text: string }> = {
  'duck typing': {
    fa: 'قرارداد از روی شکل شیء',
    text: 'اگر شیئی متدهای لازم را داشته باشد، میتوان از آن استفاده کرد؛ مهم نیست از چه کلاسی ساخته شده. «اگر مثل اردک راه برود و مثل اردک صدا کند، اردک است.»',
  },
  'constructor injection': {
    fa: 'گرفتن وابستگی ها در constructor',
    text: 'کلاس وابستگی هایش را خودش نمیسازد و آن ها را به شکل پارامتر های constructor میگیرد.',
  },
  'Strategy Pattern': {
    fa: 'الگوی استراتژی',
    text: 'رفتاری که ممکن است عوض شود را در اشیای جدا با یک قرارداد مشترک میگذاریم و هنگام اجرا یکی از آن ها را انتخاب میکنیم.',
  },
  interface: {
    fa: 'رابط',
    text: 'یک قرارداد: فهرست متدهایی که یک کلاس قول میدهد داشته باشد، بدون این که بگوید چطور پیاده میشوند. C# آن را دارد؛ جاوااسکریپت و پایتون نه.',
  },
  abstraction: {
    fa: 'انتزاع',
    text: 'توصیف «چه کاری» بدون جزئیات «چطور انجام شدن». مثلا «پیام را بفرست» بدون این که بگوییم با ایمیل یا پیامک.',
  },
  'tightly coupled': {
    fa: 'به هم چسبیده',
    text: 'وقتی دو بخش آن قدر به جزئیات هم وابسته اند که نمیشود یکی را بدون دیگری تغییر داد، تست کرد یا دوباره استفاده کرد.',
  },
  maintainable: {
    fa: 'قابل نگهداری',
    text: 'کدی که میشود فهمید، تغییر داد و تست کرد، بی آن که از خراب شدن جای دیگری بترسیم.',
  },
  refactoring: {
    fa: 'بهتر کردن ساختار کد',
    text: 'بهتر کردن ساختار کد بدون تغییر رفتار آن. خروجی برنامه قبل و بعد از refactoring یکی است.',
  },
  SRP: { fa: 'اصل تک مسئولیتی', text: 'Single Responsibility Principle' },
  OCP: { fa: 'اصل باز/بسته', text: 'Open/Closed Principle' },
  LSP: { fa: 'اصل جایگزینی لیسکوف', text: 'Liskov Substitution Principle' },
  ISP: { fa: 'اصل تفکیک رابط ها', text: 'Interface Segregation Principle' },
  DIP: { fa: 'اصل وارونگی وابستگی', text: 'Dependency Inversion Principle' },
  DI: {
    fa: 'تزریق وابستگی',
    text: 'Dependency Injection: تکنیکی که در آن وابستگی ها از بیرون به کلاس داده میشوند و کلاس خودش آن ها را نمیسازد.',
  },
}
