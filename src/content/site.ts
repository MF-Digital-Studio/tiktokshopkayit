export const brand = "TikTok Shop Kayıt";
export const domain = "tiktokshopkayit.com";
export const disclaimer =
  "Bağımsız bir ajans sitesidir, TikTok’un resmî sitesi değildir. Buradaki form bir TikTok hesabı veya mağazası açmaz; ajansımıza başvuru gönderir.";

export type Role = "brand" | "creator";

export const rolePath: Record<Role, string> = { brand: "/kayit/marka", creator: "/kayit/creator" };
export const roleName: Record<Role, string> = { brand: "Marka", creator: "Creator" };

export const hero = {
  eyebrow: "Marka ve creator ön kaydı",
  title: ["TikTok Shop’ta", "yerini ayırt."],
  text: "Ürün satmak isteyen marka da, tanıttıkça kazanmak isteyen creator da aynı yerden başlar: kısa bir ön kayıt. Kartını doldur, gerisini birlikte planlayalım.",
};

export const about = {
  title: "Videoda görülen ürün, aynı yerden alınır",
  text: "TikTok Shop, desteklenen ülkelerde alışverişi TikTok’un içine taşıyan satış özelliğidir. Kullanıcı bir video ya da canlı yayın izlerken ürün bağlantısına dokunur, ayrıntılara bakar ve uygulamadan çıkmadan sipariş verebilir.",
  sides: [
    {
      role: "brand" as Role,
      title: "Markaysan",
      points: [
        "Koşulları sağlayan pazarlarda mağazanı açar, ürünlerini listelersin.",
        "Creator’lara numune gönderip ürününü gerçek kullanımda gösterirsin.",
        "Creator kaynaklı uygun satışlarda, belirlediğin oranda komisyon ödersin.",
      ],
    },
    {
      role: "creator" as Role,
      title: "Creator’san",
      points: [
        "Ürün üretmen ya da stok tutman gerekmez.",
        "Kitlene uyan ürünü seçer, videoda veya canlı yayında denersin.",
        "Bağlantından gelen uygun satışlardan komisyon kazanabilirsin.",
      ],
    },
  ],
};

export const route: Record<Role, { title: string; text: string }[]> = {
  brand: [
    { title: "Ön kayıt", text: "Markanı, kategorini ve mağaza linkini paylaşırsın." },
    { title: "Uygunluk", text: "Hedef pazarın satıcı koşullarını ve gereken belgeleri birlikte gözden geçiririz." },
    { title: "Vitrin", text: "Ürün başlığı, görseller, fiyat, stok, kargo ve iade bilgileri hazırlanır." },
    { title: "Creator eşleşmesi", text: "Kategorine uyan creator’lar belirlenir, numune ve komisyon koşulları konuşulur." },
    { title: "İlk satış", text: "Videolar ve yayınlar yayına girer; tıklama ve siparişe bakıp düzeltme yapılır." },
  ],
  creator: [
    { title: "Ön kayıt", text: "Hesaplarını, kategorilerini ve istersen fiyatlarını paylaşırsın." },
    { title: "Uygunluk", text: "Hesabının bağlı olduğu pazarın yaş ve takipçi koşullarına birlikte bakarız." },
    { title: "Profil", text: "Hangi ürünleri inandırıcı biçimde anlatabileceğini netleştiririz." },
    { title: "Marka eşleşmesi", text: "Uygun kampanya çıktığında brief, numune ve komisyon koşulları iletilir." },
    { title: "İlk komisyon", text: "İçeriğin yayınlanır; bağlantından gelen uygun satışlar komisyona dönüşebilir." },
  ],
};

export type Guide = {
  slug: string;
  role: Role;
  title: string;
  text: string;
  sections: { heading: string; text: string }[];
};

/** YYYY-AA-GG */
export const guidesUpdated = "2026-12-26";

export const guides: Guide[] = [
  {
    slug: "ilk-urun-sayfasi-nasil-hazirlanir",
    role: "brand",
    title: "İlk ürün sayfası nasıl hazırlanır?",
    text: "Videodan gelen ziyaretçinin kararsız kalmaması için sayfada neler olmalı?",
    sections: [
      { heading: "Başlık ne söylemeli?", text: "Ürünün ne olduğu, ölçüsü ve ayırt edici tek özelliği yeter. “Harika fırsat” gibi sözler yerine “500 ml çelik matara, sızdırmaz kapaklı” gibi aranabilir bir başlık yaz." },
      { heading: "Görseller hangi soruları yanıtlamalı?", text: "Ürünün elde ne kadar yer kapladığı, kutudan ne çıktığı ve nasıl kullanıldığı görünmeli. Yalnızca beyaz fonlu katalog fotoğrafı bu soruların hiçbirini çözmez." },
      { heading: "Kargo ve iade", text: "Hazırlık süresini gerçekçi ver. Yetişemeyeceğin bir süre, olumsuz yorum ve iptal olarak geri döner. İade koşulunu da müşterinin anlayacağı dille yaz." },
      { heading: "Yayına almadan önce", text: "Sayfayı telefondan baştan sona oku. Creator’ın videoda söyleyeceği her özellik sayfada da yazıyor mu, kontrol et." },
    ],
  },
  {
    slug: "affiliate-oncesi-hesabini-hazirla",
    role: "creator",
    title: "İlk affiliate videondan önce hesabını hazırla",
    text: "Marka profiline baktığında ne görsün, ilk deneme videosu nasıl kurulsun?",
    sections: [
      { heading: "Profilin bir cümlede anlaşılsın", text: "Ne hakkında içerik ürettiğini biyografide açıkça yaz. Ev düzeni, koşu ya da cilt bakımı gibi belirgin bir alan, markanın seni eşleştirmesini kolaylaştırır." },
      { heading: "Satışsız deneme videoları", text: "Henüz bir kampanyan yoksa evindeki bir ürünü dürüstçe anlatan iki üç video çek. Işığını, sesini ve anlatım hızını burada oturtursun." },
      { heading: "İş birliğini belirt", text: "Komisyon aldığın ya da ürünü ücretsiz edindiğin durumda bunu izleyiciden saklama. Platformun iş birliği etiketini kullan ve yalnızca deneyimlediğin şeyleri söyle." },
      { heading: "Koşullar pazara göre değişir", text: "Yaş, takipçi sayısı ve ülke şartları sabit değildir. Başvurmadan önce hesabının bağlı olduğu pazarın güncel kurallarına bak." },
    ],
  },
  {
    slug: "ilk-30-gunde-siparis-ve-iade-duzeni",
    role: "brand",
    title: "İlk 30 gün: sipariş, kargo ve iade düzeni",
    text: "Bir video beklenmedik ilgi gördüğünde operasyon aksamasın.",
    sections: [
      { heading: "Stok için üst sınır koy", text: "Elinde gerçekten bulunan adedi listele. Olmayan ürünü satmak, iptal edilen sipariş ve kaybedilen güven demektir." },
      { heading: "Günlük tek bir kontrol saati", text: "Siparişleri, mesajları ve iade taleplerini her gün aynı saatte gözden geçir. Düzen, ekip küçükken hızdan daha çok işe yarar." },
      { heading: "İadeleri not et", text: "Aynı gerekçe tekrar ediyorsa sorun çoğu zaman ürün sayfasındadır: ölçü yanlış anlaşılıyor ya da renk farklı görünüyor olabilir." },
      { heading: "Ay sonunda üç soru", text: "Hangi video sipariş getirdi? Hangi ürün en çok iade edildi? Hangi creator ile devam etmek istersin? Yanıtlar ikinci ayın planıdır." },
    ],
  },
];

export const faq = [
  { q: "Bu formu doldurunca TikTok mağazam açılır mı?", a: "Hayır. Form, ajansımıza gönderilen bir ön kayıttır. Mağaza ve affiliate başvuruları TikTok’un kendi koşullarına ve onayına bağlıdır." },
  { q: "Türkiye’den ön kayıt yapabilir miyim?", a: "Evet. TikTok Shop’un kullanılabilirliği ise hedeflediğin pazara ve platformun uygunluk kurallarına bağlıdır." },
  { q: "Takipçim az, yine de başvurabilir miyim?", a: "Ön kayıt yapabilirsin. Affiliate özelliğine erişim için gereken takipçi sayısı pazara göre değişir." },
  { q: "Markam yeni, henüz sitem yok. Sorun olur mu?", a: "Web sitesi alanı isteğe bağlıdır. Markanı ve ürün kategorini yazman başlamak için yeterli." },
  { q: "Bilgilerim nerede kullanılıyor?", a: "Başvurunu değerlendirmek ve seninle iletişime geçmek için. Ayrıntılar aydınlatma metninde." },
];
