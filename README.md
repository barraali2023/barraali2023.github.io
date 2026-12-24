<p align="center">
  <img src="public/assets/portrait.webp" width="132" alt="Illustrated portrait of Bara’a Ali Baker">
</p>
<h1 align="center">براءة علي بكر · Bara’a Ali Baker</h1>
<p align="center">Software Engineer &amp; UI/UX Designer</p>
<p align="center"><a href="https://barraali2023.github.io/"><strong>زيارة الموقع · View portfolio</strong></a> &nbsp; · &nbsp; <a href="https://barraali2023.github.io/#contact">تواصل معي · Contact</a></p>

<div dir="rtl">

## أعمال مختارة

أبدأ بفهم المشكلة، ثم أحوّل احتياجات المستخدمين إلى مسارات واضحة وواجهات تفاعلية. في كل دراسة حالة أشرح دوري في الفريق والقرارات التي اتخذناها أثناء تطوير المشروع.

- [كوتش لينك](https://barraali2023.github.io/#project/coachlink) — كيف يتابع المدرب تقدّم لاعبيه على مدار أشهر حين تتوزع ملاحظاته بين الورق وواتساب؟ أعددت وثيقة المتطلبات وحالات الاستخدام، وصممت الواجهات في Figma، وشاركت في تطويرها وتولّيت ربطها بالخادم.
- [سعّرها](https://barraali2023.github.io/#project/saerha) — منصة تتيح للمتسوّقين في حمص مقارنة الأسعار ومعرفة مصدر كل سعر وتاريخ تحديثه. تولّيت تحليل المتطلبات وحالات الاستخدام، وطوّرت معظم الواجهات وشاركت في ربطها بالخادم.
- [بلندر](https://barraali2023.github.io/#projects) — مشهد سيارة من مشروع جامعي جماعي وتجربة تحويله إلى إعلان قصير.

</div>

## Selected work

| [CoachLink](https://barraali2023.github.io/#project/coachlink) | [S3ERHA](https://barraali2023.github.io/#project/saerha) |
| --- | --- |
| [![CoachLink preview](public/assets/coachlink/cover.webp)](https://barraali2023.github.io/#project/coachlink) | [![S3ERHA preview](public/assets/saerha/cover.webp)](https://barraali2023.github.io/#project/saerha) |
| Coaches needed a way to follow progress over months of training. I wrote the requirements and use cases, designed the Figma prototype, contributed to the frontend and handled API integration. | Shoppers in Homs can compare prices and check who reported each one and when. I analyzed requirements and use cases, built most interfaces and helped integrate the API. |
| [Frontend repository](https://github.com/barraali2023/CoachLink-Frontend) | [Frontend repository](https://github.com/barraali2023/sa3erha) |

[Blender showcase](https://barraali2023.github.io/#projects) · Compare our original university car animation with a short concept ad.

## About this site

Built with React, TypeScript and Vite. The site opens in Arabic, supports English and follows the visitor’s light or dark theme. The CV download follows the selected language. Formspree handles contact messages. The price simulator uses sample data.

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm run dev
```

Edit bilingual content in `src/content.ts` and media in `public/assets/`. If you fork the site, replace the personal assets and set your own Formspree ID in `src/contact-settings.ts`.

## Publish updates

Run `npm run build` and check the result with `npm run preview`. GitHub Pages serves `/docs` on `main`. Replace the contents of `docs/` with the contents of `dist/` after each build, then commit and push the updated source and published files.
