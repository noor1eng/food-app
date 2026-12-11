"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Clock, Mail } from "lucide-react";
import { useI18n } from "@/app/il8n";
import { BODY, DISPLAY, body, display } from "./fonts";
import {
  BLOG_CATEGORIES,
  POSTS,
  categoryLabelKey,
  countByCategory,
  formatDate,
  initials,
  unsplash,
} from "./data";

/* ───────────────────────── عناصر مشتركة ───────────────────────── */

function AuthorMark({ name, role, language }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ffa71c]/15 text-[11px] font-bold text-[#a95f00]"
        style={{ fontFamily: BODY }}
      >
        {initials(name)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-[12.5px] font-semibold text-stone-800">
          {name}
        </p>
        {role ? (
          <p className="truncate text-[11px] text-stone-400">{role}</p>
        ) : (
          <p className="text-[11px] text-stone-400">
            {language === "ar" ? "محرر" : "Contributor"}
          </p>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── كرت مقال ───────────────────────── */

function StoryCard({ post, language }) {
  const { t } = useI18n();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-stone-200/80 bg-white transition-colors duration-300 hover:border-[#ffa71c]/60">
      <Link
        href={`/blog/${post.slug}`}
        className="relative m-3 mb-0 block overflow-hidden rounded-[20px] bg-stone-200"
      >
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={unsplash(post.image, 800)}
            alt={post.title}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
        <span className="absolute start-3 top-3 rounded-full bg-white px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-stone-800 backdrop-blur">
          {t(categoryLabelKey(post.category))}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 pt-4">
        <div className="flex items-center gap-2 text-[11px] font-medium text-stone-400">
          <span>{formatDate(post.date, language)}</span>
          <span className="h-1 w-1 rounded-full bg-stone-300" />
          <span className="inline-flex items-center gap-1">
            <Clock size={11} />
            {t("blog.minRead", { count: post.readTime })}
          </span>
        </div>

        <Link href={`/blog/${post.slug}`} className="mt-2.5 block">
          <h3
            className="text-[20px] leading-[1.2] tracking-[-0.01em] text-stone-900 transition-colors group-hover:text-[#a95f00]"
            style={{ fontFamily: DISPLAY, fontWeight: 500 }}
          >
            {post.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-[13px] leading-[1.55] text-stone-500">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-stone-200/70 pt-5">
          <AuthorMark name={post.author} language={language} />
          <Link
            href={`/blog/${post.slug}`}
            aria-label={t("blog.readStory")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-400 transition-colors group-hover:border-[#ffa71c] group-hover:bg-[#ffa71c] group-hover:text-stone-900"
          >
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ───────────────────────── الصفحة ───────────────────────── */

export default function BlogPage() {
  const { t, language } = useI18n();
  const [active, setActive] = useState("all");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const list = useMemo(
    () =>
      active === "all"
        ? POSTS
        : POSTS.filter((post) => post.category === active),
    [active],
  );

  const featured = list[0];
  const rest = list.slice(1);
  const cover = POSTS[0];

  const filters = [
    { value: "all", label: t("blog.allStories") },
    ...BLOG_CATEGORIES.map((category) => ({
      value: category.value,
      label: t(category.labelKey),
      icon: category.icon,
    })),
  ];

  return (
    <div
      dir={language === "ar" ? "rtl" : "ltr"}
      className={`${display.variable} ${body.variable} min-h-screen bg-white text-stone-900`}
      style={{ fontFamily: BODY }}
    >
      {/* شريط المجلة */}
      <div className="border-b border-stone-300/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <span className="inline-flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.28em] text-stone-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffa71c]" />
            {t("blog.kicker")}
          </span>
          <span className="hidden text-[10.5px] font-medium uppercase tracking-[0.22em] text-stone-400 sm:inline">
            {t("blog.issue")}
          </span>
        </div>
      </div>

      {/* المقدمة + صورة الغلاف */}
      <header className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="mb-5 flex items-center gap-3 text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#a95f00]">
              <span className="h-px w-9 bg-[#ffa71c]" />
              {t("blog.tagline")}
            </p>

            <h1
              className="text-[44px] leading-[0.98] tracking-[-0.03em] text-stone-900 sm:text-[66px] lg:text-[80px]"
              style={{ fontFamily: DISPLAY, fontWeight: 500 }}
            >
              {t("blog.titleLead")}{" "}
              <em className="text-[#a95f00]">{t("blog.titleAccent")}</em>
            </h1>

            <p className="mt-6 max-w-xl text-[14.5px] leading-[1.75] text-stone-600 sm:text-[15.5px]">
              {t("blog.subtitle")}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-stone-800" />
                {t("blog.metaRecipes")}
              </span>
              <span className="text-stone-300">/</span>
              <span>{t("blog.metaPeople")}</span>
              <span className="text-stone-300">/</span>
              <span>{t("blog.metaPlaces")}</span>
            </div>
          </div>

          {/* غلاف ثابت (صورة static، بدون حركة) */}
          <div className="lg:col-span-5">
            <Link
              href={`/blog/${cover.slug}`}
              className="group relative block overflow-hidden rounded-[30px] bg-stone-200"
            >
              <div className="relative aspect-[16/11] w-full sm:aspect-[16/9] lg:aspect-[4/5]">
                <Image
                  src={unsplash(cover.image, 1100)}
                  alt={cover.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent" />

              <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
                <span className="inline-flex items-center rounded-full bg-[#ffa71c] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-stone-950">
                  {t("blog.featured")}
                </span>
                <p
                  className="mt-3 max-w-[19rem] text-[21px] leading-[1.18] text-white sm:text-[24px]"
                  style={{ fontFamily: DISPLAY, fontWeight: 500 }}
                >
                  {cover.title}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-2 text-[11.5px] font-semibold text-[#F6EBDD]">
                  {t("blog.readStory")}
                  <ArrowUpRight
                    size={14}
                    className="text-[#ffa71c] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* الفلاتر */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-y border-stone-300/70 py-4">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {filters.map((filter) => {
              const Icon = filter.icon;
              const isActive = active === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => setActive(filter.value)}
                  className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors ${
                    isActive
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-300/80 bg-transparent text-stone-500 hover:border-stone-500 hover:text-stone-800"
                  }`}
                >
                  {Icon ? (
                    <Icon
                      size={13}
                      className={isActive ? "text-[#ffa71c]" : "text-stone-400"}
                    />
                  ) : (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#ffa71c]" : "bg-stone-400"
                      }`}
                    />
                  )}
                  {filter.label}
                  <span
                    className={`text-[10px] font-bold ${
                      isActive ? "text-white/50" : "text-stone-400"
                    }`}
                  >
                    {countByCategory(filter.value)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* المقال المميز */}
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16">
        {!featured ? (
          <div className="rounded-[28px] border border-dashed border-stone-300 px-6 py-16 text-center">
            <p
              className="text-[22px] text-stone-700"
              style={{ fontFamily: DISPLAY }}
            >
              {t("blog.noStories")}
            </p>
          </div>
        ) : (
          <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative block overflow-hidden rounded-[30px] bg-stone-200 lg:col-span-7"
            >
              <div className="relative aspect-[16/11] w-full">
                <Image
                  src={unsplash(featured.image, 1400)}
                  alt={featured.title}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <span className="absolute start-4 top-4 rounded-full bg-[#FCFAF6]/95 px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-stone-800 backdrop-blur">
                {t(categoryLabelKey(featured.category))}
              </span>
            </Link>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[10.5px] font-bold uppercase tracking-[0.2em] text-stone-400">
                <span className="text-[#a95f00]">{t("blog.featured")}</span>
                <span className="h-px w-6 bg-stone-300" />
                <span>{formatDate(featured.date, language)}</span>
              </div>

              <Link href={`/blog/${featured.slug}`} className="group block">
                <h2
                  className="mt-4 text-[30px] leading-[1.08] tracking-[-0.02em] text-stone-900 transition-colors group-hover:text-[#a95f00] sm:text-[40px]"
                  style={{ fontFamily: DISPLAY, fontWeight: 500 }}
                >
                  {featured.title}
                </h2>
              </Link>

              <p className="mt-4 text-[14px] leading-[1.7] text-stone-600">
                {featured.excerpt}
              </p>

              <div className="mt-6 flex items-center gap-4">
                <AuthorMark
                  name={featured.author}
                  role={featured.role}
                  language={language}
                />
                <span className="ms-auto inline-flex items-center gap-1.5 text-[11.5px] font-medium text-stone-400">
                  <Clock size={12} />
                  {t("blog.minRead", { count: featured.readTime })}
                </span>
              </div>

              <Link
                href={`/blog/${featured.slug}`}
                className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-stone-900 py-2 ps-5 pe-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-black"
              >
                {t("blog.readStory")}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffa71c] text-stone-900 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </article>
        )}
      </section>

      {/* باقي المقالات */}
      {rest.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-stone-300/70 pb-5">
            <h2
              className="text-[26px] tracking-[-0.01em] text-stone-900 sm:text-[32px]"
              style={{ fontFamily: DISPLAY, fontWeight: 500 }}
            >
              {t("blog.latest")}
            </h2>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
              {t("blog.storiesCount", { count: list.length })}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <StoryCard key={post.slug} post={post} language={language} />
            ))}
          </div>
        </section>
      )}

      {/* اقتباس */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <span className="mx-auto mb-6 block h-px w-14 bg-white" />
        <p
          className="text-[24px] leading-[1.35] text-stone-800 sm:text-[32px]"
          style={{ fontFamily: DISPLAY, fontWeight: 400, fontStyle: "italic" }}
        >
          “{t("blog.quote")}”
        </p>
        <p className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.24em] text-stone-400">
          {t("blog.quoteBy")}
        </p>
      </section>

      {/* النشرة البريدية */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="relative overflow-hidden rounded-[30px] bg-[#1f1b16] px-6 py-11 sm:px-10 sm:py-14 lg:px-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.85) 1px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />
          <div
            className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-[#ffa71c]/20 blur-3xl"
            aria-hidden
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#ffb340]">
                <Mail size={12} />
                {t("blog.kicker")}
              </p>
              <h2
                className="mt-3 text-[30px] leading-[1.1] text-[#FBF7F1] sm:text-[40px]"
                style={{ fontFamily: DISPLAY, fontWeight: 500 }}
              >
                {t("blog.newsletterTitle")}
              </h2>
              <p className="mt-3 max-w-lg text-[13.5px] leading-[1.7] text-stone-400">
                {t("blog.newsletterText")}
              </p>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubscribed(true);
                }}
              >
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative flex-1">
                    <Mail
                      size={15}
                      className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-stone-500"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setSubscribed(false);
                      }}
                      placeholder={t("blog.emailPlaceholder")}
                      className="w-full rounded-full border border-white/15 bg-white/[0.04] py-3.5 ps-11 pe-4 text-[13px] text-white outline-none transition-colors placeholder:text-stone-500 focus:border-[#ffa71c]/70"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffa71c] px-6 py-3.5 text-[12.5px] font-bold text-stone-950 transition-colors hover:bg-[#ffb340]"
                  >
                    {subscribed && <Check size={15} />}
                    {t("blog.subscribe")}
                  </button>
                </div>
                {subscribed && (
                  <p className="mt-3 text-[11.5px] text-[#ffd28a]">
                    {t("blog.subscribed")}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
