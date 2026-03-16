"use client";
import { useState } from "react";

const treatments = [
  {
    name: "フェイシャルケア",
    desc: "最新機器と厳選コスメで肌の奥から美しさを引き出すスペシャルトリートメント。",
    price: "¥12,000〜",
    duration: "60分",
    icon: "✨",
  },
  {
    name: "ボディエステ",
    desc: "リンパドレナージュとオイルマッサージで全身のコリとむくみを徹底ケア。",
    price: "¥15,000〜",
    duration: "90分",
    icon: "🌿",
  },
  {
    name: "脱毛コース",
    desc: "敏感肌にも対応した最新光脱毛。痛みを抑えながら効果的な美肌脱毛を実現。",
    price: "¥8,000〜",
    duration: "45分",
    icon: "💎",
  },
  {
    name: "ヘッドスパ",
    desc: "頭皮から全身の疲れをほぐす極上リラクゼーション。髪のツヤも格段にアップ。",
    price: "¥9,000〜",
    duration: "50分",
    icon: "🌸",
  },
];

const plans = [
  {
    name: "体験プラン",
    price: "¥5,500",
    unit: "初回限定",
    popular: false,
    features: ["フェイシャル or ボディ（60分）", "カウンセリング付き", "スキンケアサンプル進呈", "次回使えるクーポン"],
  },
  {
    name: "月額スタンダード",
    price: "¥29,800",
    unit: "/ 月",
    popular: true,
    features: ["月2回コース施術", "全メニュー対象", "優先予約特典", "オリジナルコスメ10%OFF", "専任スタッフ担当制"],
  },
  {
    name: "月額プレミアム",
    price: "¥49,800",
    unit: "/ 月",
    popular: false,
    features: ["月4回コース施術", "全メニュー対象", "24時間優先予約", "オリジナルコスメ20%OFF", "専任スタッフ担当制", "ホームケアキット毎月進呈"],
  },
];

const faqs = [
  { q: "初めてでも大丈夫ですか？", a: "もちろんです。初回はカウンセリングをしっかり行い、お客様の肌状態やお悩みに合わせた最適なコースをご提案します。" },
  { q: "予約はどうすればできますか？", a: "お電話またはページ下部のお問い合わせフォームからご予約いただけます。ご希望の日時をお知らせください。" },
  { q: "妊娠中でも施術を受けられますか？", a: "一部施術（光脱毛・特定の機器使用メニュー）は妊娠中お断りしております。詳しくはカウンセリング時にご相談ください。" },
  { q: "キャンセルはいつまで可能ですか？", a: "前日20時までにご連絡いただければキャンセル料は発生しません。当日キャンセルは施術料金の50%をいただく場合がございます。" },
  { q: "男性でも来店できますか？", a: "当サロンは女性専用となっております。女性のお客様に安心してご来店いただける環境を大切にしております。" },
];

const voices = [
  { name: "A.K様（32歳）", text: "毎月通うようになって3ヶ月、肌のきめが明らかに変わりました。スタッフの方がいつも丁寧で、来るたびに癒されます。", stars: 5 },
  { name: "M.T様（28歳）", text: "脱毛コースを選んで大正解！痛みが少なく、効果もしっかり出ています。初回の体験プランからお世話になっています。", stars: 5 },
  { name: "Y.S様（40歳）", text: "ヘッドスパが最高すぎてリピートしています。施術後の頭の軽さは癖になります。月額プランに変えてよかったです。", stars: 5 },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", tel: "", menu: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-pink-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-widest text-rose-400">
            LUMIÈRE<span className="text-gray-400 text-sm font-normal ml-2">Beauty Salon</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-gray-500">
            <a href="#treatments" className="hover:text-rose-400 transition-colors">メニュー</a>
            <a href="#plans" className="hover:text-rose-400 transition-colors">料金</a>
            <a href="#voice" className="hover:text-rose-400 transition-colors">お客様の声</a>
            <a href="#faq" className="hover:text-rose-400 transition-colors">よくある質問</a>
            <a href="#contact" className="hover:text-rose-400 transition-colors">予約・お問い合わせ</a>
          </div>
          <a
            href="#contact"
            className="bg-rose-400 hover:bg-rose-500 text-white text-sm px-5 py-2 rounded-full transition-colors"
          >
            無料カウンセリング
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 min-h-screen flex items-center bg-gradient-to-br from-rose-50 via-pink-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-rose-100 rounded-full opacity-40 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-pink-100 rounded-full opacity-30 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <p className="text-rose-400 text-sm tracking-widest mb-4 font-medium">PREMIUM BEAUTY SALON</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-800 mb-6">
              内側から輝く<br />
              <span className="text-rose-400">あなたらしい美しさ</span>へ
            </h1>
            <p className="text-gray-500 leading-relaxed mb-8 text-lg">
              一人ひとりの肌と向き合い、丁寧なカウンセリングから始まるパーソナルエステ。<br />
              上質な時間と確かな技術で、本来の美しさを引き出します。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-4 rounded-full text-center font-medium transition-colors shadow-lg shadow-rose-200"
              >
                無料カウンセリングを予約する
              </a>
              <a
                href="#treatments"
                className="border border-rose-300 text-rose-400 hover:bg-rose-50 px-8 py-4 rounded-full text-center font-medium transition-colors"
              >
                メニューを見る
              </a>
            </div>
            <div className="mt-10 flex gap-8 text-center">
              <div>
                <p className="text-3xl font-bold text-rose-400">1,200<span className="text-lg">名+</span></p>
                <p className="text-xs text-gray-400 mt-1">累計来店数</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-rose-400">4.9<span className="text-lg">/5</span></p>
                <p className="text-xs text-gray-400 mt-1">お客様満足度</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-rose-400">8<span className="text-lg">年</span></p>
                <p className="text-xs text-gray-400 mt-1">サロン運営実績</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-rose-200 to-pink-300 rounded-full flex items-center justify-center text-9xl shadow-2xl shadow-rose-200">
                🌸
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg px-6 py-4 border border-rose-100">
                <p className="text-rose-400 font-bold text-sm">初回体験</p>
                <p className="text-gray-800 font-bold text-2xl">¥5,500</p>
                <p className="text-gray-400 text-xs">（通常¥12,000〜）</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="treatments" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-rose-400 text-sm tracking-widest mb-2">TREATMENTS</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">施術メニュー</h2>
            <p className="text-gray-400 mt-4">お客様のお悩みに合わせた多彩なメニューをご用意しています</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatments.map((t, i) => (
              <div key={i} className="group bg-rose-50 hover:bg-rose-400 rounded-2xl p-6 transition-all duration-300 cursor-default">
                <div className="text-4xl mb-4">{t.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white mb-2">{t.name}</h3>
                <p className="text-sm text-gray-500 group-hover:text-rose-100 leading-relaxed mb-4">{t.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-rose-400 group-hover:text-white font-bold">{t.price}</span>
                  <span className="text-xs text-gray-400 group-hover:text-rose-100">{t.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Points */}
      <section className="py-24 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-rose-400 text-sm tracking-widest mb-2">WHY LUMIÈRE</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">選ばれる3つの理由</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "完全個室のプライベート空間", desc: "他のお客様を気にせず、リラックスして施術を受けていただけます。非日常の贅沢な時間をご提供。" },
              { num: "02", title: "国家資格保有のスタッフ", desc: "美容師・エステティシャン資格を持つプロが担当。豊富な知識と技術で確かな効果をお届けします。" },
              { num: "03", title: "厳選のオーガニックコスメ使用", desc: "肌への安全性を最優先に、天然由来成分にこだわった高品質なコスメのみを使用しています。" },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-rose-100">
                <p className="text-5xl font-bold text-rose-100 mb-4">{f.num}</p>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-rose-400 text-sm tracking-widest mb-2">PRICING</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">料金プラン</h2>
            <p className="text-gray-400 mt-4">まずはお気軽に初回体験プランからどうぞ</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-8 border-2 ${
                  plan.popular
                    ? "border-rose-400 bg-rose-400 text-white shadow-2xl shadow-rose-200 scale-105"
                    : "border-rose-100 bg-white"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-1 rounded-full">
                    人気 No.1
                  </span>
                )}
                <p className={`text-sm font-medium mb-2 ${plan.popular ? "text-rose-100" : "text-rose-400"}`}>{plan.name}</p>
                <p className={`text-4xl font-bold mb-1 ${plan.popular ? "text-white" : "text-gray-800"}`}>{plan.price}</p>
                <p className={`text-sm mb-6 ${plan.popular ? "text-rose-100" : "text-gray-400"}`}>{plan.unit}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className={`flex items-center gap-2 text-sm ${plan.popular ? "text-white" : "text-gray-600"}`}>
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${plan.popular ? "bg-white/20" : "bg-rose-50"}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block text-center py-3 rounded-full font-medium transition-colors ${
                    plan.popular
                      ? "bg-white text-rose-400 hover:bg-rose-50"
                      : "bg-rose-400 text-white hover:bg-rose-500"
                  }`}
                >
                  このプランで予約する
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice */}
      <section id="voice" className="py-24 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-rose-400 text-sm tracking-widest mb-2">CUSTOMER VOICE</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">お客様の声</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {voices.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-rose-100">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: v.stars }).map((_, j) => (
                    <span key={j} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">「{v.text}」</p>
                <p className="text-rose-400 font-medium text-sm">{v.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-rose-400 text-sm tracking-widest mb-2">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">よくある質問</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-rose-100 rounded-2xl overflow-hidden">
                <button
                  className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-rose-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-gray-800 pr-4">{faq.q}</span>
                  <span className={`text-rose-400 text-xl transition-transform ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 py-4 bg-rose-50 text-sm text-gray-600 leading-relaxed border-t border-rose-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-rose-400 to-pink-400">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-rose-100 text-sm tracking-widest mb-2">CONTACT & RESERVATION</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">予約・お問い合わせ</h2>
            <p className="text-rose-100 mt-4">初回カウンセリングは無料です。お気軽にご相談ください。</p>
          </div>

          {submitted ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-xl">
              <div className="text-6xl mb-4">💌</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">ご予約ありがとうございます</h3>
              <p className="text-gray-500 leading-relaxed">
                2営業日以内にご登録のメールアドレスへご連絡いたします。<br />
                ご不明な点はお電話でもお気軽にご相談ください。
              </p>
              <p className="text-rose-400 font-bold text-xl mt-6">📞 03-1234-5678</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">お名前 <span className="text-rose-400">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                    placeholder="山田 花子"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">電話番号</label>
                  <input
                    type="tel"
                    value={formData.tel}
                    onChange={e => setFormData({ ...formData, tel: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                    placeholder="090-0000-0000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">メールアドレス <span className="text-rose-400">*</span></label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ご希望メニュー</label>
                <select
                  value={formData.menu}
                  onChange={e => setFormData({ ...formData, menu: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 text-gray-500"
                >
                  <option value="">選択してください</option>
                  <option>初回体験プラン</option>
                  <option>フェイシャルケア</option>
                  <option>ボディエステ</option>
                  <option>脱毛コース</option>
                  <option>ヘッドスパ</option>
                  <option>月額スタンダード</option>
                  <option>月額プレミアム</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">メッセージ・ご希望の日時</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none"
                  placeholder="ご希望の日時やご質問をご記入ください"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-rose-400 hover:bg-rose-500 text-white py-4 rounded-full font-medium transition-colors shadow-lg shadow-rose-200"
              >
                無料カウンセリングを予約する
              </button>
              <p className="text-xs text-gray-400 text-center">送信後、2営業日以内にご連絡いたします</p>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-2xl font-bold text-white tracking-widest mb-2">LUMIÈRE</p>
          <p className="text-sm mb-6">Beauty Salon ｜ 完全個室プライベートサロン</p>
          <div className="flex justify-center gap-8 text-sm mb-8">
            <a href="#treatments" className="hover:text-rose-400 transition-colors">メニュー</a>
            <a href="#plans" className="hover:text-rose-400 transition-colors">料金</a>
            <a href="#voice" className="hover:text-rose-400 transition-colors">お客様の声</a>
            <a href="#faq" className="hover:text-rose-400 transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-rose-400 transition-colors">予約・お問い合わせ</a>
          </div>
          <p className="text-xs text-gray-600">© 2024 LUMIÈRE Beauty Salon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
