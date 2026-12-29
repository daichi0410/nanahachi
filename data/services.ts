// 事業データ。
// name / slug は新ワイヤー準拠の暫定（06 D012 OPEN）。
// draft 内はすべて大輔さんのワイヤーフレーム由来の「仮」文言で、正式承認前（CONTENT_INVENTORY.md）。
// ワイヤーで伏せ字（[◯◯] 等）だった数値・料金・FAQ回答・根拠は意図的に入れていない。捏造しないこと。

export type ServiceSlug = "web" | "system" | "dx" | "creative" | "recruit";

export interface ServiceDraft {
  en: string;
  catch: string;
  lead: string;
  goal: string;
  stats: { value: string; label: string }[];
  issueTitle: string;
  issues: string[];
  approachTitle: string;
  approach: { en: string; title: string; text: string }[];
  strengths: { title: string; text: string }[];
  scope: { title: string; text: string }[];
  prices: { label: string; value: string; note: string }[];
  process: { title: string; text: string }[];
  related: ServiceSlug[];
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  kanji: string;
  karutaImage: string;
  kanjiImage: string;
  /** 対応する正式な札が未制作で、既存札を仮に充てている（07 M-05） */
  karutaProvisional: boolean;
  draft: ServiceDraft;
}

export const services: Service[] = [
  {
    "slug": "web",
    "name": "Web制作",
    "kanji": "制",
    "karutaImage": "/images/「制」カルタの画像.png",
    "kanjiImage": "/images/「制」文字.png",
    "karutaProvisional": false,
    "draft": {
      "en": "WEB PRODUCTION",
      "catch": "“らしさ”が伝わり、\n問い合わせにつながるサイトを。",
      "lead": "自社撮影の写真・動画と、取材から生まれた言葉で、会社の魅力をまっすぐ届けるWebサイトをつくります。公開後の集客の見える化まで伴走します。",
      "goal": "公開・運用",
      "stats": [
        {
          "value": "撮影〜実装",
          "label": "一社完結"
        }
      ],
      "issueTitle": "こんなWebの課題はありませんか？",
      "issues": [
        "サイトが古く、スマホで見づらい。自分たちで更新もできない",
        "会社の雰囲気や働く人の魅力が、サイトから伝わらない",
        "アクセスはあるのに、問い合わせや応募につながらない",
        "前に頼んだ制作会社では、どこにでもあるデザインになった",
        "公開後の保守やセキュリティが不安",
        "予約・EC・マッチングなど、仕組みも一緒につくりたい"
      ],
      "approachTitle": "会社を知ることから、伝わるサイトを設計します",
      "approach": [
        {
          "en": "MITATERU",
          "title": "見立てる",
          "text": "ヒアリングと現場取材で、強みと「誰に・何を・どう伝えるか」を言語化します。"
        },
        {
          "en": "SHITATERU",
          "title": "仕立てる",
          "text": "撮影・コピー・デザイン・実装を一つの設計図で。素材も言葉も借り物にしません。"
        },
        {
          "en": "WAKASERU",
          "title": "沸かせる",
          "text": "GA4での計測、AI検索（AIO・GEO）対策、更新サポートで、公開後も育てます。"
        }
      ],
      "strengths": [
        {
          "title": "撮影から実装まで、一社で完結",
          "text": "自社機材とカメラマンで撮影するから、写真・動画・サイトのトーンがぶれません。"
        },
        {
          "title": "メニュー選択式の明瞭会計",
          "text": "ページ数・機能・演出を項目ごとに選べる料金表。「一式◯◯万円」にしません。"
        },
        {
          "title": "公開後の安心まで設計",
          "text": "月額の保守管理で更新・アップデートに対応。"
        }
      ],
      "scope": [
        {
          "title": "Webサイト制作",
          "text": "コーポレート・採用・サービスサイト"
        },
        {
          "title": "LPサイト制作",
          "text": "広告・キャンペーン用の1枚ページ"
        },
        {
          "title": "EC・ポータルサイト構築",
          "text": "商品販売・情報ポータル"
        },
        {
          "title": "マッチングサイト構築",
          "text": "求人・予約・仲介の仕組み"
        },
        {
          "title": "アプリ開発",
          "text": "Web・スマホアプリ"
        },
        {
          "title": "保守管理（月額）",
          "text": "更新・アップデート・監視"
        }
      ],
      "prices": [
        {
          "label": "コーポレートサイト",
          "value": "100万円〜",
          "note": "6〜7ページ・撮影込み"
        }
      ],
      "process": [
        {
          "title": "お問い合わせ",
          "text": "フォーム・電話・LINE"
        },
        {
          "title": "ヒアリング",
          "text": "目的・課題・予算"
        },
        {
          "title": "ご提案・お見積り",
          "text": "メニュー選択式"
        },
        {
          "title": "取材・撮影",
          "text": "自社機材で撮影"
        },
        {
          "title": "デザイン",
          "text": "ワイヤー→デザイン"
        },
        {
          "title": "実装・テスト",
          "text": "スマホ対応・計測設定"
        },
        {
          "title": "公開・運用",
          "text": "保守・改善提案"
        }
      ],
      "related": [
        "creative",
        "dx"
      ]
    }
  },
  {
    "slug": "system",
    "name": "システム開発",
    "kanji": "開",
    "karutaImage": "/images/「開」カルタの画像.png",
    "kanjiImage": "/images/「開」文字.png",
    "karutaProvisional": false,
    "draft": {
      "en": "SYSTEM DEVELOPMENT",
      "catch": "業務を理解してから、\nつくるシステム開発。",
      "lead": "現場の流れを知ることから始めて、使う人が迷わない仕組みを設計・開発します。古いシステムの刷新や保守の引き継ぎもご相談ください。",
      "goal": "運用",
      "stats": [],
      "issueTitle": "こんな開発課題はありませんか？",
      "issues": [
        "Excelや紙での管理が限界にきている",
        "古いシステムのサポート終了（EOL）が迫っている",
        "パッケージが業務に合わず、結局手作業が残っている",
        "前の開発会社と連絡が取れず、中身がブラックボックス",
        "ECやWebサービスを始めたいが、何から決めればいいか分からない",
        "工場・設備の機械と連携した仕組みが欲しい"
      ],
      "approachTitle": "業務の理解から、最適なシステム構成を設計します",
      "approach": [
        {
          "en": "UNDERSTAND",
          "title": "業務を知る",
          "text": "現場ヒアリングと業務フローの可視化で、本当に困っているところを特定します。"
        },
        {
          "en": "DESIGN",
          "title": "構成を選ぶ",
          "text": "既存SaaSの活用か、開発か。費用対効果で身の丈に合った構成をご提案します。"
        },
        {
          "en": "RUN",
          "title": "使われ続けるまで伴走",
          "text": "導入後の保守運用・改善・EOL対応まで。つくって終わりにしません。"
        }
      ],
      "strengths": [
        {
          "title": "現場の言葉で話せる",
          "text": "石油・設備工事など実業を持つグループだから、ITの専門用語ではなく現場の言葉で要件を詰められます。"
        },
        {
          "title": "使いやすい画面までデザイン",
          "text": "制作会社ならではのUI設計で、マニュアルがなくても使える画面に。"
        },
        {
          "title": "小さく始めて、育てる",
          "text": "いきなり大規模にせず、効果の出る機能から段階的に開発します。"
        }
      ],
      "scope": [
        {
          "title": "基幹システム刷新",
          "text": "販売・在庫・会計まわり"
        },
        {
          "title": "EC・Webサービス開発",
          "text": "自社サービスの立ち上げ"
        },
        {
          "title": "保守運用・EOL対応",
          "text": "引き継ぎ・延命・移行"
        },
        {
          "title": "ECサイト・EC構築",
          "text": "カート・決済・受注管理"
        },
        {
          "title": "組込み・制御系への対応",
          "text": "機械・設備との連携"
        }
      ],
      "prices": [
        {
          "label": "業務システム開発",
          "value": "個別見積り",
          "note": "要件定義後に確定"
        }
      ],
      "process": [
        {
          "title": "お問い合わせ",
          "text": "概要の共有"
        },
        {
          "title": "要件ヒアリング",
          "text": "現場の確認"
        },
        {
          "title": "業務分析",
          "text": "フローの可視化"
        },
        {
          "title": "要件定義・お見積り",
          "text": "範囲と費用を確定"
        },
        {
          "title": "設計・開発",
          "text": "画面→機能"
        },
        {
          "title": "テスト・導入",
          "text": "操作レクチャー"
        },
        {
          "title": "保守運用",
          "text": "改善・EOL対応"
        }
      ],
      "related": [
        "dx",
        "web"
      ]
    }
  },
  {
    "slug": "dx",
    "name": "DX化診断",
    "kanji": "運",
    "karutaImage": "/images/「運」カルタの画像.png",
    "kanjiImage": "/images/「運」文字.png",
    "karutaProvisional": true,
    "draft": {
      "en": "DX CHECKUP",
      "catch": "どこから手をつけるか、\nまず診断から。",
      "lead": "請求・勤怠・顧客管理・SNSまで。今の業務を棚卸しして、ムダと属人化を見える化し、身の丈に合ったデジタル化をご提案します。",
      "goal": "定着",
      "stats": [],
      "issueTitle": "こんな業務の悩みはありませんか？",
      "issues": [
        "請求書を毎月手作業でつくっている",
        "勤怠をタイムカードや紙で集計している",
        "顧客情報が担当者ごとにバラバラ",
        "案件やタスクの進み具合が見えない",
        "営業活動が担当者まかせになっている",
        "在庫・商品の数が合わない",
        "SNSを始めたいが、運用できる人がいない"
      ],
      "approachTitle": "業務の棚卸しから、ムリなく続くデジタル化を設計します",
      "approach": [
        {
          "en": "CHECK",
          "title": "診断する",
          "text": "1日の業務の流れをヒアリングし、手作業・二重入力・属人化ポイントを洗い出します。"
        },
        {
          "en": "PRESCRIBE",
          "title": "処方する",
          "text": "既存ツールで済むならそれを。必要な部分だけ開発。費用対効果つきでご提案します。"
        },
        {
          "en": "SETTLE",
          "title": "定着させる",
          "text": "設定・データ移行・社内レクチャーまで伴走し、現場で使われる状態にします。"
        }
      ],
      "strengths": [
        {
          "title": "売り込まない診断",
          "text": "開発ありきではなく、無料ツールや既存サービスで解決できるならそれをおすすめします。"
        },
        {
          "title": "中小企業の現場を知っている",
          "text": "グループで石油・設備工事の会社を運営し、同じ悩みに向き合ってきました。"
        },
        {
          "title": "SNSや発信までまとめて相談",
          "text": "業務改善だけでなく、SNS運用や採用発信まで同じ窓口で。"
        }
      ],
      "scope": [
        {
          "title": "請求書発行システム",
          "text": ""
        },
        {
          "title": "勤怠入力業務",
          "text": ""
        },
        {
          "title": "顧客管理システム",
          "text": ""
        },
        {
          "title": "タスク管理システム",
          "text": ""
        },
        {
          "title": "営業システム",
          "text": ""
        },
        {
          "title": "商品管理システム",
          "text": ""
        },
        {
          "title": "SNS運用",
          "text": ""
        }
      ],
      "prices": [],
      "process": [
        {
          "title": "お申し込み",
          "text": "フォームから"
        },
        {
          "title": "ヒアリング",
          "text": "1〜2時間"
        },
        {
          "title": "業務の見える化",
          "text": "フロー整理"
        },
        {
          "title": "診断レポート",
          "text": "課題と優先順位"
        },
        {
          "title": "改善のご提案",
          "text": "費用対効果つき"
        },
        {
          "title": "導入",
          "text": "設定・移行"
        },
        {
          "title": "定着支援",
          "text": "運用フォロー"
        }
      ],
      "related": [
        "system",
        "web"
      ]
    }
  },
  {
    "slug": "creative",
    "name": "撮影・映像制作",
    "kanji": "撮",
    "karutaImage": "/images/「撮」カルタの画像.png",
    "kanjiImage": "/images/撮文字.png",
    "karutaProvisional": false,
    "draft": {
      "en": "PHOTO & MOVIE",
      "catch": "人と仕事の魅力を、\nまっすぐ映す。",
      "lead": "写真撮影から、会社紹介・採用動画、CM、ショートドラマまで。現場取材で見つけた“らしさ”を、企画・脚本から撮影・編集まで一貫してかたちにします。",
      "goal": "活用",
      "stats": [
        {
          "value": "自社機材",
          "label": "撮影〜編集を内製"
        }
      ],
      "issueTitle": "こんな発信の悩みはありませんか？",
      "issues": [
        "求人票だけでは、仕事の魅力が伝わらない",
        "周年や会社紹介の映像をつくりたいが、何から始めればいいか分からない",
        "サイトの写真がスマホ撮影やフリー素材ばかり",
        "CMやショートドラマで、SNSから認知を広げたい",
        "社員インタビューをしたいが、緊張して本音が出ない",
        "撮った素材を、サイトやSNSで使い回せていない"
      ],
      "approachTitle": "取材から、“らしさ”が伝わる映像を企画します",
      "approach": [
        {
          "en": "MITATERU",
          "title": "見立てる",
          "text": "現場取材とインタビューで伝えるべき魅力を見つけ、企画・脚本・絵コンテに落とし込みます。"
        },
        {
          "en": "SHITATERU",
          "title": "仕立てる",
          "text": "自社機材で撮影・編集。現場の空気を壊さない少人数クルーで動きます。"
        },
        {
          "en": "WAKASERU",
          "title": "沸かせる",
          "text": "サイト・SNS・採用媒体・展示会へ。一度の撮影素材を何度も使える形で納品します。"
        }
      ],
      "strengths": [
        {
          "title": "現場の撮影に強い",
          "text": "工場・物流・設備工事など、現場で働く人の撮影を得意としています。"
        },
        {
          "title": "企画・脚本から一貫",
          "text": "構成・脚本・絵コンテまで自社で。撮るだけの外注になりません。"
        },
        {
          "title": "一度の撮影で、まとめて素材化",
          "text": "写真・動画・サイト用素材を同じ撮影日に。費用も手間も抑えます。"
        }
      ],
      "scope": [
        {
          "title": "写真撮影",
          "text": "人物・現場・商品"
        },
        {
          "title": "動画撮影",
          "text": "会社紹介・周年・サービス紹介"
        },
        {
          "title": "CM撮影",
          "text": "Web CM・SNS広告"
        },
        {
          "title": "ショートドラマ制作",
          "text": "縦型・SNS向け"
        },
        {
          "title": "採用インタビュー",
          "text": "社員・現場の声"
        }
      ],
      "prices": [],
      "process": [
        {
          "title": "お問い合わせ",
          "text": "目的・用途の共有"
        },
        {
          "title": "ヒアリング",
          "text": "伝えたいこと"
        },
        {
          "title": "企画・構成",
          "text": "ご提案・お見積り"
        },
        {
          "title": "脚本・絵コンテ",
          "text": "内容の確定"
        },
        {
          "title": "ロケハン・撮影",
          "text": "自社機材で"
        },
        {
          "title": "編集・確認",
          "text": "修正回まで"
        },
        {
          "title": "納品・活用",
          "text": "媒体別に書き出し"
        }
      ],
      "related": [
        "web",
        "recruit"
      ]
    }
  },
  {
    "slug": "recruit",
    "name": "人材採用・採用支援",
    "kanji": "求",
    "karutaImage": "/images/「求」カルタの画像.png",
    "kanjiImage": "/images/「求」文字.png",
    "karutaProvisional": false,
    "draft": {
      "en": "RECRUITING",
      "catch": "伝えるから、出会うまで。\n現場職の採用をまるごと支援。",
      "lead": "採用サイト・動画で魅力を伝え、人材紹介・派遣、現場職特化のBLUE HEROで出会いをつくる。入社後の定着まで一緒に考えます。",
      "goal": "入社・定着",
      "stats": [
        {
          "value": "現場職",
          "label": "特化領域"
        }
      ],
      "issueTitle": "こんな採用の悩みはありませんか？",
      "issues": [
        "求人を出しても応募が来ない",
        "応募があっても現場に合わず、すぐ辞めてしまう",
        "ドライバー・技術職など現場職の採用が特に難しい",
        "採用に時間をかけられる担当者がいない",
        "繁忙期だけ人手が欲しい",
        "求職者に会社の魅力を伝える材料がない"
      ],
      "approachTitle": "伝える・出会う・定着するを、一つの窓口で",
      "approach": [
        {
          "en": "TELL",
          "title": "伝える",
          "text": "採用サイト・動画・社員インタビューで、求人票では伝わらない魅力を届けます。"
        },
        {
          "en": "MEET",
          "title": "出会う",
          "text": "人材紹介・派遣、現場職特化のBLUE HEROで、合う人との出会いをつくります。"
        },
        {
          "en": "STAY",
          "title": "定着する",
          "text": "入社後のフォローや、評価・手当など定着につながる仕組みづくりもご相談いただけます。"
        }
      ],
      "strengths": [
        {
          "title": "自らも現場職を雇用する会社",
          "text": "グループで石油配送ドライバーや設備技術者を採用・育成してきた当事者です。"
        },
        {
          "title": "現場職特化のBLUE HERO",
          "text": "現場で働く人に特化した採用サービスで、ミスマッチを減らします。"
        },
        {
          "title": "クリエイティブと採用を一体で",
          "text": "撮影・サイト制作のチームがいるから、魅力づくりから募集までつながります。"
        }
      ],
      "scope": [
        {
          "title": "人材紹介",
          "text": ""
        },
        {
          "title": "人材派遣",
          "text": ""
        },
        {
          "title": "採用サイト制作",
          "text": "採用専用サイト・LP"
        },
        {
          "title": "採用動画・インタビュー",
          "text": "社員の声を届ける"
        },
        {
          "title": "BLUE HERO",
          "text": "現場職特化の採用サービス"
        }
      ],
      "prices": [],
      "process": [
        {
          "title": "お問い合わせ",
          "text": "採用状況の共有"
        },
        {
          "title": "ヒアリング",
          "text": "求める人物像"
        },
        {
          "title": "採用要件の整理",
          "text": "条件・訴求点"
        },
        {
          "title": "求人・素材制作",
          "text": "サイト・動画"
        },
        {
          "title": "募集・紹介",
          "text": "BLUE HERO連携"
        },
        {
          "title": "面接・入社",
          "text": "日程調整"
        },
        {
          "title": "定着フォロー",
          "text": "入社後の面談"
        }
      ],
      "related": [
        "creative",
        "web"
      ]
    }
  }
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
