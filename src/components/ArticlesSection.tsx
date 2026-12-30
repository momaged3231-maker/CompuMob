import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MessageCircle,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_PHONES } from '../data/services';
import type { Locale } from '../i18n/types';
import type { CmsArticleRecord } from '../utils/cmsValidation';
import { buildWhatsAppUrl } from '../utils/contact';
import {
  PRECISION_EASE,
  ScrollReveal,
  SpotlightCard,
  StaggerContainer,
} from './MotionPrimitives';
import { OptimizedImage } from './OptimizedImage';

interface ArticlesSectionProps {
  locale: Locale;
  articles: CmsArticleRecord[];
}

const ARTICLES_COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    readMore: string;
    closeLabel: string;
    whatsappBtn: string;
    whatsappPrefill: (title: string) => string;
  }
> = {
  ar: {
    eyebrow: 'المعرفة والأخبار التقنية',
    heading: 'مواضيع وأدلة تقنية من فريق Compu Mob',
    subtitle:
      'نصائح هندسية وتحديثات حول أنظمة المراقبة، الشبكات، والحلول الذكية المناسبة لبيئة دهب.',
    readMore: 'اقرأ الموضوع كاملاً',
    closeLabel: 'إغلاق المقال',
    whatsappBtn: 'استفسر عن هذا الموضوع عبر واتساب',
    whatsappPrefill: (title) =>
      `مرحباً Compu Mob، قرأت موضوع "${title}" وأود الاستفسار عنه.`,
  },
  en: {
    eyebrow: 'Technical Insights & Updates',
    heading: 'Articles & Guides from Compu Mob',
    subtitle:
      'Engineering guides and updates on CCTV, WiFi networks, and smart systems tailored for Dahab.',
    readMore: 'Read full article',
    closeLabel: 'Close article',
    whatsappBtn: 'Ask about this topic on WhatsApp',
    whatsappPrefill: (title) =>
      `Hello Compu Mob, I read "${title}" and would like to inquire about it.`,
  },
  de: {
    eyebrow: 'Fachbeiträge & Updates',
    heading: 'Artikel & Ratgeber von Compu Mob',
    subtitle:
      'Technische Tipps zu Videoüberwachung, WLAN-Netzen und Smart-Systemen in Dahab.',
    readMore: 'Vollständigen Artikel lesen',
    closeLabel: 'Artikel schließen',
    whatsappBtn: 'Über WhatsApp anfragen',
    whatsappPrefill: (title) =>
      `Hallo Compu Mob, ich habe "${title}" gelesen und habe eine Frage dazu.`,
  },
  ru: {
    eyebrow: 'Технические статьи и новости',
    heading: 'Статьи и руководства от Compu Mob',
    subtitle:
      'Полезные советы по видеонаблюдению, WiFi-сетям и умным системам в Дахабе.',
    readMore: 'Читать полностью',
    closeLabel: 'Закрыть статью',
    whatsappBtn: 'Задать вопрос в WhatsApp',
    whatsappPrefill: (title) =>
      `Здравствуйте, Compu Mob! Я прочитал статью «${title}» и хочу уточнить детали.`,
  },
  fr: {
    eyebrow: 'Conseils Techniques & Actualités',
    heading: 'Articles et Guides de Compu Mob',
    subtitle:
      'Conseils pratiques sur la vidéosurveillance, le WiFi et les systèmes intelligents à Dahab.',
    readMore: 'Lire l’article complet',
    closeLabel: 'Fermer l’article',
    whatsappBtn: 'Poser une question sur WhatsApp',
    whatsappPrefill: (title) =>
      `Bonjour Compu Mob, j'ai lu « ${title} » et je souhaite en savoir plus.`,
  },
  zh: {
    eyebrow: '技术资讯与指南',
    heading: 'Compu Mob 技术文章与指南',
    subtitle:
      '专为达哈卜环境打造的监控系统、WiFi 网络及智能安防工程建议与动态。',
    readMore: '阅读全文',
    closeLabel: '关闭文章',
    whatsappBtn: '通过 WhatsApp 咨询此主题',
    whatsappPrefill: (title) =>
      `您好 Compu Mob，我阅读了「${title}」，想进一步咨询相关细节。`,
  },
  ko: {
    eyebrow: '기술 인사이트 및 소식',
    heading: 'Compu Mob 기술 기사 및 가이드',
    subtitle:
      '다합 환경에 맞춘 CCTV, WiFi 네트워크 및 스마트 시스템 엔지니어링 팁과 업데이트.',
    readMore: '전체 기사 읽기',
    closeLabel: '기사 닫기',
    whatsappBtn: 'WhatsApp으로 문의하기',
    whatsappPrefill: (title) =>
      `안녕하세요 Compu Mob, "${title}" 글을 읽고 문의드립니다.`,
  },
  ja: {
    eyebrow: '技術情報・最新ニュース',
    heading: 'Compu Mob 技術記事・ガイド',
    subtitle:
      'ダハブの環境に合わせた防犯カメラ、WiFiネットワーク、スマートシステムの導入ヒント。',
    readMore: '全文を読む',
    closeLabel: '記事を閉じる',
    whatsappBtn: 'WhatsAppでこのトピックを質問する',
    whatsappPrefill: (title) =>
      `こんにちは Compu Mob、「${title}」の記事を読んでお問い合わせしました。`,
  },
};

export function ArticlesSection({ locale, articles }: ArticlesSectionProps) {
  const [selectedArticle, setSelectedArticle] =
    useState<CmsArticleRecord | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedArticle]);

  if (articles.length === 0) {
    return null;
  }

  const copy = ARTICLES_COPY[locale];
  const isRtl = locale === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="articles"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-24 tech-bg-surface border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl space-y-2.5 sm:space-y-3 mb-8 sm:mb-10">
          <p className="text-sm font-semibold text-[#0052cc] dark:text-blue-400">
            {copy.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {copy.heading}
          </h2>
          <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <StaggerContainer
          staggerDelay={0.07}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {articles.map((article) => (
            <SpotlightCard
              key={article.id}
              as="article"
              className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0052cc]/60 dark:hover:border-blue-500/60"
            >
              {article.coverImage && (
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 cursor-pointer"
                >
                  <OptimizedImage
                    src={article.coverImage}
                    alt={article.title}
                    sizes="(max-width: 768px) 94vw, 390px"
                    className="w-full h-full object-cover group-hover:scale-105"
                  />
                </button>
              )}

              <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#0052cc] dark:text-blue-400">
                      {article.category}
                    </span>
                    {article.readTime && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{article.readTime}</span>
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052cc] dark:text-blue-400 hover:underline self-start cursor-pointer"
                >
                  <span>{copy.readMore}</span>
                  <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </SpotlightCard>
          ))}
        </StaggerContainer>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.24, ease: PRECISION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#0052cc] dark:text-blue-400">
                    {selectedArticle.category}
                    {selectedArticle.readTime ? ` · ${selectedArticle.readTime}` : ''}
                  </p>
                  <h3
                    id="article-modal-title"
                    className="text-base sm:text-xl font-bold text-slate-950 dark:text-white mt-0.5"
                  >
                    {selectedArticle.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label={copy.closeLabel}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {selectedArticle.coverImage && (
                  <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <OptimizedImage
                      src={selectedArticle.coverImage}
                      alt={selectedArticle.title}
                      priority
                      sizes="(max-width: 768px) 94vw, 720px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <p className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedArticle.summary}
                </p>

                <div className="space-y-4 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-loose whitespace-pre-line">
                  {selectedArticle.body}
                </div>

                <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href={buildWhatsAppUrl(
                      CONTACT_PHONES[0].international,
                      copy.whatsappPrefill(selectedArticle.title),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.whatsappBtn}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
